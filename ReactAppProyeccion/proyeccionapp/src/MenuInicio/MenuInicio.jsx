import { useState, useEffect } from "react";
import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import SolicitudProyeccion from "./SolicitudProyeccion.jsx";
import RealizarSolicitud from "./RealizarSolicitud.jsx";
import EstadisticasProyeccion from "./EstadisticasProyeccion.jsx";
import RevisarSolicitudes from "./RevisarSolicitudes.jsx";

import GestionInsumos from "./GestionInsumos/GestionInsumos.jsx";
import AdministracionInsumos from "./GestionInsumos/AdministracionInsumos.jsx";
import GestionProveedores from "./GestionInsumos/GestionProveedores.jsx";

import GestionUsuarios from "./GestionUsuario/GestionUsuario.jsx";
import GestionRoles from "./GestionUsuario/GestionRoles.jsx";

import LogsIniciosession from "./Reportes/LogsInicioSession.jsx";

import Inicio from "./Inicio.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./MenuInicio.css";

function MenuInicio() {
  const [usuario, setUsuario] = useState(null);

  const [openProyeccion, setOpenProyeccion] = useState(false);
  const [openInsumos, setOpenInsumos] = useState(false);
  const [openUsuarios, setOpenUsuarios] = useState(false);
  const [openReportes, setOpenReportes] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) {
      setUsuario(JSON.parse(userData));
    }
  }, []);

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="d-flex vh-100 dashboard-bg">
      <div
        className="sidebar d-flex flex-column"
        style={{
          background: "#495A7C",
        }}
      >
        <div className="sidebar-header text-center p-3 border-bottom">
          <img
            src="https://picsum.photos/100"
            alt="Avatar de prueba"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              border: "2px solid #415a77",
              padding: "3px",
              marginBottom: "8px",
            }}
          />
          <h6 className="fw-bold mb-1 small">{usuario.nombreCompleto}</h6>
          <p className="text-white-50 mb-0 small">{usuario.rol}</p>
          <p className="text-white-50 mb-0 small">{usuario.correo}</p>
        </div>

        <ul className="nav flex-column p-2 sidebar-nav small">
          {/* Inicio */}
          <li className="nav-item mb-0 mt-1">
            <NavLink
              to="/menu/Inicio"
              className={({ isActive }) =>
                `nav-link rounded py-1 px-2 ${
                  isActive ? "active-link" : "hover-link"
                }`
              }
              style={{
                background: "#5B6989",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.9rem",
              }}
            >
              Inicio
            </NavLink>
          </li>

          {/* Gestión de Proyecciones */}
          <li className="nav-item mb-0 mt-1">
            <button
              className="nav-link rounded w-100 text-start fw-bold py-1 px-2"
              style={{
                background: "#5B6989",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.9rem",
              }}
              onClick={() => setOpenProyeccion(!openProyeccion)}
            >
              Gestión de Proyecciones ▾
            </button>
            {openProyeccion && (
              <ul className="nav flex-column mt-1 ms-2 small">
                <li className="nav-item mb-0">
                  <NavLink
                    to="/menu/RealizarSolicitud"
                    className={({ isActive }) =>
                      `nav-link rounded py-1 px-2 ${
                        isActive ? "active-link" : "hover-link"
                      }`
                    }
                    style={{
                      background: "#5B6989",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "0.85rem",
                    }}
                  >
                    Realizar solicitud
                  </NavLink>
                </li>
                <li className="nav-item mb-0">
                  <NavLink
                    to="/menu/RevisarSolicitudes"
                    className={({ isActive }) =>
                      `nav-link rounded py-1 px-2 ${
                        isActive ? "active-link" : "hover-link"
                      }`
                    }
                    style={{
                      background: "#5B6989",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "0.85rem",
                    }}
                  >
                    Aprobar solicitud
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Gestión de Insumos */}
          <li className="nav-item mb-0 mt-1">
            <button
              className="nav-link rounded w-100 text-start fw-bold py-1 px-2"
              style={{
                background: "#5B6989",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.9rem",
              }}
              onClick={() => setOpenInsumos(!openInsumos)}
            >
              Gestión de Insumos ▾
            </button>
            {openInsumos && (
              <ul className="nav flex-column mt-1 ms-2 small">
                <li className="nav-item mb-0">
                  <NavLink to="/menu/GestionInsumos" className="nav-link rounded py-1 px-2 text-white hover-link" style={{ background: "#5B6989", fontSize: "0.85rem" }}>
                    Gestión de insumos
                  </NavLink>
                </li>
                <li className="nav-item mb-0">
                  <NavLink to="/menu/AdminInsumos" className="nav-link rounded py-1 px-2 text-white hover-link" style={{ background: "#5B6989", fontSize: "0.85rem" }}>
                    Administración de insumos
                  </NavLink>
                </li>
                <li className="nav-item mb-0">
                  <NavLink to="/menu/Proveedores" className="nav-link rounded py-1 px-2 text-white hover-link" style={{ background: "#5B6989", fontSize: "0.85rem" }}>
                    Gestión de proveedores
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Gestión de Usuarios */}
          <li className="nav-item mb-0 mt-1">
            <button
              className="nav-link rounded w-100 text-start fw-bold py-1 px-2"
              style={{
                background: "#5B6989",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.9rem",
              }}
              onClick={() => setOpenUsuarios(!openUsuarios)}
            >
              Gestión de Usuarios ▾
            </button>
            {openUsuarios && (
              <ul className="nav flex-column mt-1 ms-2 small">
                <li className="nav-item mb-0">
                  <NavLink to="/menu/Usuarios" className="nav-link rounded py-1 px-2 text-white hover-link" style={{ background: "#5B6989", fontSize: "0.85rem" }}>
                    Administración de usuarios
                  </NavLink>
                </li>
                <li className="nav-item mb-0">
                  <NavLink to="/menu/RolesPermisos" className="nav-link rounded py-1 px-2 text-white hover-link" style={{ background: "#5B6989", fontSize: "0.85rem" }}>
                    Roles y permisos
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Reportes */}
          <li className="nav-item mb-0 mt-1">
            <button
              className="nav-link rounded w-100 text-start fw-bold py-1 px-2"
              style={{
                background: "#5B6989",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.9rem",
              }}
              onClick={() => setOpenReportes(!openReportes)}
            >
              Reportes ▾
            </button>
            {openReportes && (
              <ul className="nav flex-column mt-1 ms-2 small">
                <li className="nav-item mb-0">
                  <NavLink to="/menu/Logs" className="nav-link rounded py-1 px-2 text-white hover-link" style={{ background: "#5B6989", fontSize: "0.85rem" }}>
                    Logs de inicio de sesión
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>

        {/* Cerrar sesión */}
        <div className="mt-auto p-2 border-top text-center">
          <button
            className="btn w-100 fw-bold py-1"
            style={{
              background: "#A1A8BC",
              borderRadius: 12,
              fontSize: "0.9rem",
            }}
            onClick={() => {
              localStorage.removeItem("usuario");
              window.location.href = "/login";
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Contenido dinámico */}
      <div className="flex-grow-1 content-area overflow-auto">
        <Routes>
          <Route index element={<Navigate to="Inicio" replace />} />
          <Route path="Inicio" element={<Inicio />} />

          {/* Proyecciones */}
          <Route path="RealizarSolicitud" element={<RealizarSolicitud />} />
          <Route path="RevisarSolicitudes" element={<RevisarSolicitudes />} />
          <Route path="SolicitudProyeccion" element={<SolicitudProyeccion />} />
          <Route path="EstadisticasProyeccion" element={<EstadisticasProyeccion />} />

          {/* Insumos */}
          <Route path="GestionInsumos" element={<GestionInsumos/>} />
          <Route path="AdminInsumos" element={<AdministracionInsumos/>} />
          <Route path="Proveedores" element={<GestionProveedores/>} />

          {/* Usuarios */}
          <Route path="Usuarios" element={<GestionUsuarios/>} />
          <Route path="RolesPermisos" element={<GestionRoles/>} />

          {/* Reportes */}
          <Route path="Logs" element={<LogsIniciosession/>} />
        </Routes>
      </div>
    </div>
  );
}

export default MenuInicio;