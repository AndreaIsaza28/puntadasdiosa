package com.puntadasdediosa.pedidos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import static java.util.stream.Collectors.toUnmodifiableMap;

@Component
class Catalogo {
    private final Map<String, Producto> productos;
    private final boolean muestra;

    Catalogo(JsonMapper mapper) throws IOException {
        try (var archivo = new ClassPathResource("catalog-data.json").getInputStream()) {
            var catalogo = mapper.readValue(archivo, ArchivoCatalogo.class);
            productos = catalogo.products().stream().collect(toUnmodifiableMap(Producto::id, producto -> producto));
            muestra = catalogo.sampleCatalog();
        }
    }

    Producto buscar(String id) {
        return productos.get(id);
    }

    boolean esMuestra() {
        return muestra;
    }

    record ArchivoCatalogo(boolean sampleCatalog, List<Producto> products) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    record Producto(String id, String name, long price) {}
}
