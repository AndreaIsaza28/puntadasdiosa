CREATE SEQUENCE IF NOT EXISTS pedido_codigo_seq START WITH 1;

CREATE TABLE IF NOT EXISTS pedido (
    codigo VARCHAR(32) PRIMARY KEY,
    solicitud_id UUID NOT NULL UNIQUE,
    nombre VARCHAR(80) NOT NULL,
    direccion VARCHAR(250) NOT NULL,
    nota VARCHAR(300) NOT NULL,
    total BIGINT NOT NULL CHECK (total >= 0),
    es_muestra BOOLEAN NOT NULL,
    estado VARCHAR(32) NOT NULL,
    creado_en TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pedido_linea (
    pedido_codigo VARCHAR(32) NOT NULL REFERENCES pedido(codigo),
    producto_id VARCHAR(100) NOT NULL,
    producto_nombre VARCHAR(180) NOT NULL,
    cantidad INTEGER NOT NULL CHECK (cantidad BETWEEN 1 AND 99),
    precio_unitario BIGINT NOT NULL CHECK (precio_unitario >= 0),
    PRIMARY KEY (pedido_codigo, producto_id)
);
