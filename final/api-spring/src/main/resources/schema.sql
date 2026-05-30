CREATE TABLE IF NOT EXISTS tipo (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS calendario (
    id SERIAL PRIMARY KEY,
    fecha DATE NOT NULL,
    id_tipo BIGINT NOT NULL REFERENCES tipo(id),
    descripcion VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS usuario (
    id SERIAL PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    clave VARCHAR(100) NOT NULL,
    roles VARCHAR(50)
);

INSERT INTO tipo (id, tipo) VALUES (1, 'Dia laboral') ON CONFLICT (tipo) DO NOTHING;
INSERT INTO tipo (id, tipo) VALUES (2, 'Fin de Semana') ON CONFLICT (tipo) DO NOTHING;
INSERT INTO tipo (id, tipo) VALUES (3, 'Dia festivo') ON CONFLICT (tipo) DO NOTHING;

INSERT INTO usuario (usuario, nombre, clave, roles)
VALUES ('admin', 'Administrador', '123', 'ADMIN')
ON CONFLICT (usuario) DO NOTHING;
