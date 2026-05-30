INSERT INTO tipo (id, tipo) VALUES (1, 'Dia laboral') ON CONFLICT (tipo) DO NOTHING;
INSERT INTO tipo (id, tipo) VALUES (2, 'Fin de Semana') ON CONFLICT (tipo) DO NOTHING;
INSERT INTO tipo (id, tipo) VALUES (3, 'Dia festivo') ON CONFLICT (tipo) DO NOTHING;

SELECT setval(pg_get_serial_sequence('tipo', 'id'), 3, true);

INSERT INTO usuario (usuario, nombre, clave, roles)
VALUES ('admin', 'Administrador', '123', 'ADMIN')
ON CONFLICT (usuario) DO NOTHING;
