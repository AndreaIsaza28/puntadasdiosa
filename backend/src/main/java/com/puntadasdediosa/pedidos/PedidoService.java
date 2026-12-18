package com.puntadasdediosa.pedidos;

import com.puntadasdediosa.pedidos.PedidoController.Confirmacion;
import com.puntadasdediosa.pedidos.PedidoController.Item;
import com.puntadasdediosa.pedidos.PedidoController.Solicitud;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.server.ResponseStatusException;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.NumberFormat;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.UUID;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.CONFLICT;

@Service
class PedidoService {
    private static final String PENDIENTE = "PENDIENTE_CONFIRMACION";

    private final JdbcTemplate db;
    private final TransactionTemplate transaccion;
    private final Catalogo catalogo;
    private final String whatsapp;

    PedidoService(JdbcTemplate db, TransactionTemplate transaccion, Catalogo catalogo,
                  @Value("${pedidos.whatsapp}") String whatsapp) {
        if (!whatsapp.matches("[1-9][0-9]{7,14}")) {
            throw new IllegalArgumentException("Configura el número de WhatsApp con código de país y solo dígitos.");
        }
        this.db = db;
        this.transaccion = transaccion;
        this.catalogo = catalogo;
        this.whatsapp = whatsapp;
    }

    Confirmacion registrar(Solicitud solicitud) {
        var datos = normalizar(solicitud);
        try {
            return transaccion.execute(estado -> buscar(solicitud.solicitudId())
                .map(existente -> confirmarExistente(existente, datos))
                .orElseGet(() -> crear(solicitud.solicitudId(), datos)));
        } catch (DuplicateKeyException exception) {
            return buscar(solicitud.solicitudId())
                .map(existente -> confirmarExistente(existente, datos))
                .orElseThrow(() -> exception);
        }
    }

    private DatosPedido normalizar(Solicitud solicitud) {
        var items = solicitud.productos().stream().sorted(Comparator.comparing(Item::productoId)).toList();
        if (items.stream().map(Item::productoId).distinct().count() != items.size()) {
            throw new ResponseStatusException(BAD_REQUEST, "Hay productos repetidos.");
        }
        return new DatosPedido(solicitud.nombre().strip(), solicitud.direccion().strip(),
            solicitud.nota().strip(), items);
    }

    private Confirmacion crear(UUID solicitudId, DatosPedido datos) {
        var lineas = datos.items().stream().map(this::cotizar).toList();
        var total = lineas.stream().mapToLong(Linea::subtotal).sum();
        var consecutivo = db.queryForObject("SELECT nextval('pedido_codigo_seq')", Long.class);
        var codigo = String.format(Locale.ROOT, "PD-%06d", consecutivo);
        var pedido = new Pedido(codigo, datos.nombre(), datos.direccion(), datos.nota(),
            total, catalogo.esMuestra(), PENDIENTE);
        db.update("""
            INSERT INTO pedido (codigo, solicitud_id, nombre, direccion, nota, total, es_muestra, estado)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, codigo, solicitudId, pedido.nombre(), pedido.direccion(), pedido.nota(),
            total, pedido.muestra(), PENDIENTE);
        db.batchUpdate("""
            INSERT INTO pedido_linea (pedido_codigo, producto_id, producto_nombre, cantidad, precio_unitario)
            VALUES (?, ?, ?, ?, ?)
            """, lineas, lineas.size(), (statement, linea) -> {
                statement.setString(1, codigo);
                statement.setString(2, linea.productoId());
                statement.setString(3, linea.nombre());
                statement.setInt(4, linea.cantidad());
                statement.setLong(5, linea.precioUnitario());
            });
        return confirmar(pedido, lineas);
    }

    private Linea cotizar(Item item) {
        var producto = catalogo.buscar(item.productoId());
        if (producto == null) {
            throw new ResponseStatusException(BAD_REQUEST, "Hay un producto que ya no está disponible.");
        }
        return new Linea(producto.id(), producto.name(), item.cantidad(), producto.price());
    }

    private Optional<Pedido> buscar(UUID solicitudId) {
        return db.query("""
            SELECT codigo, nombre, direccion, nota, total, es_muestra, estado
            FROM pedido WHERE solicitud_id = ?
            """, (row, index) -> new Pedido(row.getString("codigo"), row.getString("nombre"),
            row.getString("direccion"), row.getString("nota"), row.getLong("total"),
            row.getBoolean("es_muestra"), row.getString("estado")), solicitudId).stream().findFirst();
    }

    private Confirmacion confirmarExistente(Pedido pedido, DatosPedido datos) {
        var lineas = db.query("""
            SELECT producto_id, producto_nombre, cantidad, precio_unitario
            FROM pedido_linea WHERE pedido_codigo = ? ORDER BY producto_id
            """, (row, index) -> new Linea(row.getString("producto_id"), row.getString("producto_nombre"),
            row.getInt("cantidad"), row.getLong("precio_unitario")), pedido.codigo());
        var items = lineas.stream().map(linea -> new Item(linea.productoId(), linea.cantidad())).toList();
        var guardado = new DatosPedido(pedido.nombre(), pedido.direccion(), pedido.nota(), items);
        if (!guardado.equals(datos)) {
            throw new ResponseStatusException(CONFLICT, "El código de solicitud ya corresponde a otro pedido.");
        }
        return confirmar(pedido, lineas);
    }

    private Confirmacion confirmar(Pedido pedido, List<Linea> lineas) {
        var cop = NumberFormat.getIntegerInstance(Locale.forLanguageTag("es-CO"));
        var mensaje = new StringBuilder(pedido.muestra()
            ? "Hola, Puntadas de Diosa. Este es un pedido de demostración."
            : "Hola, Puntadas de Diosa. Quiero confirmar mi pedido por encargo.");
        mensaje.append("\n\nCódigo de pedido: ").append(pedido.codigo())
            .append("\nNombre: ").append(pedido.nombre())
            .append("\nDirección de entrega: ").append(pedido.direccion())
            .append("\nNota: ").append(pedido.nota()).append("\n\nProductos:\n");
        for (var linea : lineas) {
            mensaje.append("• ").append(linea.cantidad()).append(" × ").append(linea.nombre())
                .append(" — $").append(cop.format(linea.subtotal())).append(" COP\n");
        }
        mensaje.append("\nTotal estimado: $").append(cop.format(pedido.total()))
            .append(" COP\n\n¿Me confirman el tiempo de elaboración, la entrega y la forma de pago?");
        var enlace = "https://wa.me/" + whatsapp + "?text="
            + URLEncoder.encode(mensaje.toString(), StandardCharsets.UTF_8).replace("+", "%20");
        return new Confirmacion(pedido.codigo(), pedido.total(), pedido.estado(), enlace);
    }

    private record DatosPedido(String nombre, String direccion, String nota, List<Item> items) {}

    private record Pedido(String codigo, String nombre, String direccion, String nota,
                          long total, boolean muestra, String estado) {}

    private record Linea(String productoId, String nombre, int cantidad, long precioUnitario) {
        long subtotal() {
            return cantidad * precioUnitario;
        }
    }
}
