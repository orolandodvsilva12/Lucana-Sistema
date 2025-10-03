-- =====================================
-- TABLA: Estados
-- =====================================
CREATE TABLE Estados (
    IdEstado SERIAL PRIMARY KEY,
    NombreEstado VARCHAR(50) NOT NULL,
    Descripcion VARCHAR(150)
);

INSERT INTO Estados (NombreEstado, Descripcion) VALUES
('Activo', 'Elemento en uso'),
('Inactivo', 'Elemento no disponible'),
('Bloqueado', 'Elemento restringido');

-- =====================================
-- TABLA: Roles
-- =====================================
CREATE TABLE Roles (
    IdRol SERIAL PRIMARY KEY,
    NombreRol VARCHAR(50) NOT NULL UNIQUE,
    Descripcion VARCHAR(150),
    IdEstado INT NOT NULL REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaModificacion TIMESTAMP
);

INSERT INTO Roles (NombreRol, Descripcion, IdEstado) VALUES
('Administrador', 'Rol con acceso completo', 1),
('Empleado', 'Rol con permisos limitados', 1),
('Auditor', 'Rol solo lectura', 1);

-- =====================================
-- TABLA: Usuarios
-- =====================================
CREATE TABLE Usuarios (
    IdUsuario SERIAL PRIMARY KEY,
    NombreUsuario VARCHAR(50) NOT NULL UNIQUE,
    ContraseñaHash VARCHAR(255) NOT NULL,
    NombreCompleto VARCHAR(100),
    Correo VARCHAR(100),
    IdEstado INT NOT NULL REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaModificacion TIMESTAMP
);

-- Contraseña "123456" cifrada con bcrypt ejemplo:
INSERT INTO Usuarios (NombreUsuario, ContraseñaHash, NombreCompleto, Correo, IdEstado) VALUES
('Orlando', '$2a$11$EjemploHashBCrypt', 'Orlando Sanchez', 'orlando@email.com', 1),
('Maria', '$2a$11$EjemploHashBCrypt', 'Maria Perez', 'maria@email.com', 1),
('Juan', '$2a$11$EjemploHashBCrypt', 'Juan Lopez', 'juan@email.com', 1);

-- =====================================
-- TABLA: Opciones
-- =====================================
CREATE TABLE Opciones (
    IdOpcion SERIAL PRIMARY KEY,
    NombreOpcion VARCHAR(100) NOT NULL,
    Descripcion VARCHAR(150),
    IdEstado INT NOT NULL REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaModificacion TIMESTAMP
);

INSERT INTO Opciones (NombreOpcion, Descripcion, IdEstado) VALUES
('Gestion Usuarios', 'Crear, editar y eliminar usuarios', 1),
('Gestion Roles', 'Asignar roles a usuarios', 1);

-- =====================================
-- TABLA: Permisos
-- =====================================
CREATE TABLE Permisos (
    IdPermiso SERIAL PRIMARY KEY,
    NombrePermiso VARCHAR(50) NOT NULL,
    Descripcion VARCHAR(150),
    IdEstado INT NOT NULL REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaModificacion TIMESTAMP
);

INSERT INTO Permisos (NombrePermiso, Descripcion, IdEstado) VALUES
('Leer', 'Permiso de lectura', 1),
('Escribir', 'Permiso de escritura', 1),
('Eliminar', 'Permiso de eliminación', 1);

-- =====================================
-- TABLA: Rol_Opcion_Permiso
-- =====================================
CREATE TABLE Rol_Opcion_Permiso (
    IdRol INT NOT NULL REFERENCES Roles(IdRol),
    IdOpcion INT NOT NULL REFERENCES Opciones(IdOpcion),
    IdPermiso INT NOT NULL REFERENCES Permisos(IdPermiso),
    IdEstado INT NOT NULL REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaModificacion TIMESTAMP,
    PRIMARY KEY (IdRol, IdOpcion, IdPermiso)
);

-- Ejemplo: Admin tiene todos los permisos sobre todas las opciones
INSERT INTO Rol_Opcion_Permiso (IdRol, IdOpcion, IdPermiso, IdEstado) VALUES
(1, 1, 1, 1),
(1, 1, 2, 1),
(1, 1, 3, 1),
(1, 2, 1, 1),
(1, 2, 2, 1),
(1, 2, 3, 1);

-- =====================================
-- TABLA: Usuario_Rol
-- =====================================
CREATE TABLE Usuario_Rol (
    IdUsuario INT NOT NULL REFERENCES Usuarios(IdUsuario),
    IdRol INT NOT NULL REFERENCES Roles(IdRol),
    IdEstado INT NOT NULL REFERENCES Estados(IdEstado),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaModificacion TIMESTAMP,
    PRIMARY KEY (IdUsuario, IdRol)
);

-- Ejemplo: asignar roles a usuarios
INSERT INTO Usuario_Rol (IdUsuario, IdRol, IdEstado) VALUES
(1, 1, 1), -- Orlando es Administrador
(2, 2, 1), -- Maria es Empleado
(3, 3, 1); -- Juan es Auditor