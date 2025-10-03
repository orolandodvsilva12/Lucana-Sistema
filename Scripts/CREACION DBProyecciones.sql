-- ===============================
-- CREACIÓN DE TABLAS
-- ===============================

-- Tabla Estados
CREATE TABLE Estados (
    IdEstado SERIAL PRIMARY KEY,
    NombreEstado VARCHAR(50) NOT NULL,
    Descripcion TEXT
);

-- Tabla Pedidos
CREATE TABLE Pedidos (
    IdPedido SERIAL PRIMARY KEY,
    CodigoPedido VARCHAR(20) NOT NULL,
    Cliente VARCHAR(100) NOT NULL,
    Producto VARCHAR(100) NOT NULL,
    Cantidad INT NOT NULL,
    FechaPedido DATE NOT NULL,
    IdEstado INT REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT NOW(),
    FechaModificacion TIMESTAMP DEFAULT NOW()
);

-- Tabla SolicitudProyeccion
CREATE TABLE SolicitudProyeccion (
    IdSolicitud SERIAL PRIMARY KEY,
    IdUsuario INT NOT NULL, -- sin FK porque está en otra BD
    PeriodoProyeccion VARCHAR(50),
    DetalleSolicitud TEXT,
    Observacion TEXT,
    IdEstado INT REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT NOW(),
    FechaModificacion TIMESTAMP DEFAULT NOW()
);


-- Tabla ReporteProyeccion
CREATE TABLE ReporteProyeccion (
    IdReporte SERIAL PRIMARY KEY,
    IdSolicitud INT REFERENCES SolicitudProyeccion(IdSolicitud),
    Posicion VARCHAR(50),
    Resultado TEXT,
    IdEstado INT REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT NOW(),
    FechaModificacion TIMESTAMP DEFAULT NOW()
);

-- Tabla Logs

CREATE TABLE Logs (
    IdLog SERIAL PRIMARY KEY,
    IdUsuario INT NOT NULL, -- solo número, validado desde la app
    Accion VARCHAR(100) NOT NULL,
    Detalle TEXT,
    FechaEvento TIMESTAMP DEFAULT NOW(),
    IdEstado INT REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT NOW(),
    FechaModificacion TIMESTAMP DEFAULT NOW()
);
-- ===============================
-- INSERTS DE PRUEBA
-- ===============================

-- Estados
INSERT INTO Estados (NombreEstado, Descripcion) VALUES
('Habilitado', 'Usuario o registro habilitado'),
('Inhabilitado', 'Usuario o registro inhabilitado'),
('Aprobado', 'Solicitud o reporte aprobado'),
('Rechazado', 'Solicitud o reporte rechazado'),
('Observado', 'Solicitud con observaciones'),
('Pendiente de aprobación', 'Esperando aprobación'),
('Pendiente de elaboración', 'Esperando ser elaborado');

-- Pedidos
INSERT INTO Pedidos (CodigoPedido, Cliente, Producto, Cantidad, FechaPedido, IdEstado) VALUES
('PED001', 'Cliente A', 'Producto X', 10, '2025-09-01', 1),
('PED002', 'Cliente B', 'Producto Y', 5, '2025-09-05', 5),
('PED003', 'Cliente C', 'Producto Z', 20, '2025-09-10', 6);

-- Solicitudes de proyección
INSERT INTO SolicitudProyeccion (IdUsuario, PeriodoProyeccion, DetalleSolicitud, Observacion, IdEstado) VALUES
(1, '2025-Q4', 'Proyección ventas Producto X', 'Ninguna', 5),
(2, '2026-Q1', 'Proyección ventas Producto Y', 'Revisar datos históricos', 4);

-- Reportes de proyección
INSERT INTO ReporteProyeccion (IdSolicitud, Posicion, Resultado, IdEstado) VALUES
(1, 'Regional', 'Se espera incremento del 15%', 3),
(2, 'Nacional', 'Falta información en inventarios', 4);

-- Logs
INSERT INTO Logs (IdUsuario, Accion, Detalle, IdEstado) VALUES
(1, 'Login', 'Usuario John Doe inició sesión', 1),
(2, 'Creación de Solicitud', 'Solicitud de proyección creada por Maria Lopez', 5),
(3, 'Intento de acceso', 'Usuario inhabilitado intentó acceder', 2);