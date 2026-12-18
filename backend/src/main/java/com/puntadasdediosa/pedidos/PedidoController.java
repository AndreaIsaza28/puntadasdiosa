package com.puntadasdediosa.pedidos;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
class PedidoController {
    private final PedidoService pedidos;

    PedidoController(PedidoService pedidos) {
        this.pedidos = pedidos;
    }

    @PostMapping("/api/pedidos")
    @ResponseStatus(HttpStatus.CREATED)
    Confirmacion registrar(@Valid @RequestBody Solicitud solicitud) {
        return pedidos.registrar(solicitud);
    }

    record Solicitud(
        @NotNull UUID solicitudId,
        @NotBlank @Size(max = 80) String nombre,
        @NotBlank @Size(max = 250) String direccion,
        @NotBlank @Size(max = 300) String nota,
        @NotNull @Size(min = 1, max = 100) List<@NotNull @Valid Item> productos
    ) {}

    record Item(
        @NotBlank @Size(max = 100) String productoId,
        @NotNull @Min(1) @Max(99) Integer cantidad
    ) {}

    record Confirmacion(String codigo, long total, String estado, String whatsappUrl) {}
}
