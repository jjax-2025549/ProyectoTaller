USE proyecto_taller_gt_IN5AV;

-- Departamentos
INSERT INTO departamentos (nombre, codigo) VALUES
('Guatemala', 'GT-01'),
('Quetzaltenango', 'GT-09'),
('Sacatepequez', 'GT-03'),
('Escuintla', 'GT-05'),
('Alta Verapaz', 'GT-16');

-- Municipios
INSERT INTO municipios (nombre, departamento_id) VALUES
('Guatemala', 1),
('Mixco', 1),
('Villa Nueva', 1),
('Quetzaltenango', 2),
('Antigua Guatemala', 3),
('Escuintla', 4),
('Coban', 5);

-- Usuarios
INSERT INTO usuarios (nombre, email, password, municipio_id, rol) VALUES
('Juan Perez', 'juan.perez@example.com', '123456', 1, 'ciudadano'),
('Maria Lopez', 'maria.lopez@example.com', '123456', 2, 'ciudadano'),
('Carlos Ramirez', 'carlos.ramirez@example.com', '123456', 3, 'voluntario'),
('Ana Garcia', 'ana.garcia@example.com', '123456', 4, 'administrador'),
('Luis Morales', 'luis.morales@example.com', '123456', 5, 'ciudadano');

-- Categorias de reporte
INSERT INTO categorias_reporte (nombre, descripcion) VALUES
('Infraestructura', 'Danos en calles, puentes y edificios publicos'),
('Agua y saneamiento', 'Fugas, cortes de agua y drenajes'),
('Alumbrado publico', 'Postes o luminarias danadas'),
('Basura y desechos', 'Basureros clandestinos o acumulacion de desechos'),
('Seguridad', 'Zonas inseguras o falta de vigilancia');

-- Reportes
INSERT INTO reportes (titulo, descripcion, estado, usuario_id, categoria_id, municipio_id) VALUES
('Bache en calle principal', 'Bache grande y peligroso para vehiculos', 'pendiente', 1, 1, 1),
('Fuga de agua en zona 5', 'Fuga constante desde hace una semana', 'en_proceso', 2, 2, 2),
('Poste de luz danado', 'El poste no enciende desde hace dias', 'pendiente', 3, 3, 3),
('Basurero clandestino', 'Acumulacion de basura en terreno baldio', 'resuelto', 4, 4, 4),
('Falta de vigilancia nocturna', 'Zona oscura y sin patrullaje', 'pendiente', 5, 5, 5);

-- Comentarios
INSERT INTO comentarios (contenido, reporte_id, usuario_id) VALUES
('Confirmo el problema, paso todos los dias por ahi', 1, 2),
('Ya se reporto a la municipalidad', 2, 1),
('Sigue igual, no han venido a reparar', 3, 4),
('Gracias por la rapida atencion', 4, 5),
('Necesitamos mas iluminacion tambien', 5, 3);

-- Eventos
INSERT INTO eventos (nombre, descripcion, fecha, municipio_id) VALUES
('Jornada de limpieza comunitaria', 'Limpieza de calles y areas verdes', '2026-08-15 09:00:00', 1),
('Reforestacion en Mixco', 'Siembra de arboles nativos', '2026-08-22 08:00:00', 2),
('Feria de salud gratuita', 'Consultas medicas y jornada de vacunacion', '2026-09-05 08:30:00', 4),
('Brigada de reparacion de calles', 'Bacheo comunitario', '2026-09-12 07:00:00', 3),
('Recoleccion de alimentos', 'Acopio para familias vulnerables', '2026-09-20 10:00:00', 5);

-- Voluntarios
INSERT INTO voluntarios (usuario_id, evento_id) VALUES
(1, 1),
(2, 1),
(3, 2),
(4, 3),
(5, 4);

-- Donaciones
INSERT INTO donaciones (monto, usuario_id, evento_id) VALUES
(100.50, 1, 3),
(250.00, 2, 3),
(75.25, 3, 5),
(500.00, 4, 5),
(30.00, 5, 1);

-- Recursos
INSERT INTO recursos (nombre, tipo, cantidad, municipio_id) VALUES
('Agua embotellada', 'suministro', 200, 1),
('Kits de primeros auxilios', 'medico', 50, 2),
('Bolsas de alimentos', 'alimento', 150, 4),
('Palas y herramientas', 'herramienta', 30, 3),
('Cobijas', 'abrigo', 80, 5);
