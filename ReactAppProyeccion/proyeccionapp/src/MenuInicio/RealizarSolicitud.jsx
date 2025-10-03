import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function EstadisticasProyeccion() {
    const [resultados, setResultados] = useState([]);
    const [form, setForm] = useState({
        fechaInicio: "",
        fechaFin: "",
        empleado: "",
        estado: ""
    });
    const [usuario, setUsuario] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [detalleModal, setDetalleModal] = useState(false);
    const [detalleSeleccionado, setDetalleSeleccionado] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem("usuario");
        if (userData) {
            setUsuario(JSON.parse(userData));
        }
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const buscarProyecciones = () => {
        setResultados([
            {
                id: 1,
                empleado: "Juan Pérez",
                codigo: "PRJ001",
                fecha: "2025-09-23",
                estado: "Aprobado"
            },
            {
                id: 2,
                empleado: "María López",
                codigo: "PRJ002",
                fecha: "2025-09-22",
                estado: "Pendiente de aprobación"
            }
        ]);
    };

    const limpiar = () => {
        setForm({
            fechaInicio: "",
            fechaFin: "",
            empleado: "",
            estado: ""
        });
        setResultados([]);
    };

    return (
        <div className="container-fluid p-4">
            <h1 className="mb-4 text-center">Gestión de solicitudes</h1>

            <fieldset className="border p-3 rounded">
                <legend className="w-auto px-2">Datos de búsqueda</legend>

                <div className="row mb-3">
                    <div className="col-6">
                        <h6>Los datos con (*) son obligatorios</h6>
                    </div>
                    <div className="col-6 text-end">
                        <button
                            className="btn text-white"
                            style={{ background: "#8CDE66" }}
                            onClick={() => setShowModal(true)}
                        >
                            + Nueva solicitud
                        </button>
                    </div>
                </div>

                <div className="row mb-3">
                    <div className="col-6">
                        <label className="form-label">Fecha inicio</label>
                        <input
                            type="date"
                            className="form-control"
                            name="fechaInicio"
                            value={form.fechaInicio}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-6">
                        <label className="form-label">Fecha fin</label>
                        <input
                            type="date"
                            className="form-control"
                            name="fechaFin"
                            value={form.fechaFin}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-6">
                        <label className="form-label">Nombre empleado</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ingrese el nombre del empleado"
                            name="empleado"
                            value={form.empleado}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-6">
                        <label className="form-label">Estado</label>
                        <select
                            className="form-control"
                            name="estado"
                            value={form.estado}
                            onChange={handleChange}
                        >
                            <option value="">Seleccione un estado</option>
                            <option value="Habilitado">Habilitado</option>
                            <option value="Inhabilitado">Inhabilitado</option>
                            <option value="Aprobado">Aprobado</option>
                            <option value="Observado">Observado</option>
                            <option value="Pendiente de aprobación">
                                Pendiente de aprobación
                            </option>
                            <option value="Pendiente de elaboración">
                                Pendiente de elaboración
                            </option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col d-flex justify-content-center gap-3">
                        <button
                            className="btn text-white"
                            onClick={buscarProyecciones}
                            style={{ background: "#8CDE66" }}
                        >
                            Buscar
                        </button>
                        <button
                            className="btn text-white"
                            onClick={limpiar}
                            style={{ background: "#E95976" }}
                        >
                            Limpiar
                        </button>
                    </div>
                </div>
            </fieldset>

            <div className="row mt-4">
                <h4>Resultados</h4>
                {resultados.length > 0 ? (
                    <table className="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Empleado</th>
                                <th>Código Proyección</th>
                                <th>Fecha Registro</th>
                                <th>Estado</th>
                                <th>Opción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {resultados.map((r, index) => (
                                <tr key={r.id}>
                                    <td>{index + 1}</td>
                                    <td>{r.empleado}</td>
                                    <td>{r.codigo}</td>
                                    <td>{r.fecha}</td>
                                    <td>{r.estado}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-info"
                                            onClick={() => {
                                                setDetalleSeleccionado(r);
                                                setDetalleModal(true);
                                            }}
                                        >
                                            Ver detalle
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="alert alert-warning text-center">
                        No hay resultados
                    </div>
                )}
            </div>

            {/* Modal Nueva Solicitud */}
            {showModal && (
                <>
                    <div
                        className="modal-backdrop fade show"
                        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    ></div>

                    <div
                        className="modal fade show d-block"
                        tabIndex="-1"
                        style={{ animation: "fadeIn 0.3s ease-out" }}
                    >
                        <div className="modal-dialog modal-lg modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Realizar Solicitud</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3 text-center border-bottom pb-3">
                                        <img
                                            src="https://picsum.photos/100"
                                            alt="Avatar de prueba"
                                            style={{
                                                width: "80px",
                                                height: "80px",
                                                borderRadius: "50%",
                                                border: "2px solid #415a77",
                                                padding: "3px",
                                                marginBottom: "8px"
                                            }}
                                        />
                                        <h6 className="fw-bold mb-1">{usuario.nombreCompleto}</h6>
                                        <p className="text-muted mb-0 small">{usuario.rol}</p>
                                        <p className="text-muted mb-0 small">{usuario.correo}</p>
                                    </div>

                                    <fieldset>
                                        <div className="row">
                                            <div className="col-6 mb-3">
                                                <label htmlFor="fechaInicio" className="form-label">
                                                    Fecha inicio
                                                </label>
                                                <input
                                                    id="fechaInicio"
                                                    type="date"
                                                    className="form-control"
                                                />
                                            </div>
                                            <div className="col-6 mb-3">
                                                <label htmlFor="fechaFin" className="form-label">
                                                    Fecha fin
                                                </label>
                                                <input
                                                    id="fechaFin"
                                                    type="date"
                                                    className="form-control"
                                                />
                                            </div>
                                            <div className="col-12 mb-3">
                                                <label htmlFor="descripcion" className="form-label">
                                                    Descripción de proyección
                                                </label>
                                                <textarea
                                                    id="descripcion"
                                                    className="form-control"
                                                    rows="3"
                                                ></textarea>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>

                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}
                                    >
                                        Cerrar
                                    </button>
                                    <button
                                        type="button"
                                        className="btn text-white"
                                        style={{ background: "#8CDE66" }}
                                        onClick={() => {
                                            alert("Solicitud registrada");
                                            setShowModal(false);
                                        }}
                                    >
                                        Guardar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Modal Detalle Proyección */}
            {detalleModal && detalleSeleccionado && (
                <>
                    <div
                        className="modal-backdrop fade show"
                        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    ></div>

                    <div
                        className="modal fade show d-block"
                        tabIndex="-1"
                        style={{ animation: "fadeInUp 0.4s ease-out" }}
                    >
                        <div className="modal-dialog modal-md modal-dialog-centered">
                            <div className="modal-content shadow-lg rounded-3 border-0">
                                {/* Cabecera */}
                                <div
                                    className="modal-header bg-white"
                                    style={{
                                        borderBottom: "2px solid #000000ff",
                                        borderTopLeftRadius: "12px",
                                        borderTopRightRadius: "12px"
                                    }}
                                >
                                    <h5 className="modal-title fw-bold text-dark">
                                        Detalle de la Proyección
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setDetalleModal(false)}
                                    ></button>
                                </div>

                                {/* Cuerpo */}
                                <div className="modal-body p-4">
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item">
                                            <strong>Empleado:</strong>{" "}
                                            {detalleSeleccionado.empleado}
                                        </li>
                                        <li className="list-group-item">
                                            <strong>Código:</strong>{" "}
                                            {detalleSeleccionado.codigo}
                                        </li>
                                        <li className="list-group-item">
                                            <strong>Fecha:</strong>{" "}
                                            {detalleSeleccionado.fecha}
                                        </li>
                                        <li className="list-group-item">
                                            <strong>Estado:</strong>{" "}
                                            {detalleSeleccionado.estado}
                                        </li>
                                    </ul>
                                </div>

                                {/* Footer */}
                                <div className="modal-footer bg-light">
                                    <button
                                        className="btn btn-secondary rounded-pill"
                                        onClick={() => setDetalleModal(false)}
                                    >
                                        Cerrar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Animación con CSS */}
                    <style>{`
            @keyframes fadeInUp {
                from { 
                    opacity: 0; 
                    transform: translateY(30px); 
                }
                to { 
                    opacity: 1; 
                    transform: translateY(0); 
                }
            }
        `}</style>
                </>
            )}

        </div>
    );
}