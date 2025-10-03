import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Inicio.css";
import {
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    BarChart,
    Bar,
    Legend,
} from "recharts";

export default function EstadisticasProyeccion() {
    const [fechaInicio, setFechaInicio] = useState("");
    const [fechaFin, setFechaFin] = useState("");
    const [proyecciones, setProyecciones] = useState([
        { id: 1, empleado: "Juan Pérez", codigo: "PR-001", fecha: "2025-09-15", estado: "Aprobado" },
        { id: 2, empleado: "María Gómez", codigo: "PR-002", fecha: "2025-09-12", estado: "Pendiente" },
        { id: 3, empleado: "Carlos López", codigo: "PR-003", fecha: "2025-09-05", estado: "Rechazado" },
    ]);

    const [proyeccionSeleccionada, setProyeccionSeleccionada] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const data = [
        { name: "Enero", demanda: 400, proyeccion: 450 },
        { name: "Febrero", demanda: 300, proyeccion: 320 },
        { name: "Marzo", demanda: 500, proyeccion: 480 },
        { name: "Abril", demanda: 700, proyeccion: 680 },
    ];

    const filtrar = () => {
        if (!fechaInicio || !fechaFin) return;
        setProyecciones((prev) =>
            prev.filter((p) => p.fecha >= fechaInicio && p.fecha <= fechaFin)
        );
    };

    const limpiar = () => {
        setFechaInicio("");
        setFechaFin("");
        setProyecciones([
            { id: 1, empleado: "Juan Pérez", codigo: "PR-001", fecha: "2025-09-15", estado: "Aprobado" },
            { id: 2, empleado: "María Gómez", codigo: "PR-002", fecha: "2025-09-12", estado: "Pendiente" },
            { id: 3, empleado: "Carlos López", codigo: "PR-003", fecha: "2025-09-05", estado: "Rechazado" },
        ]);
    };

    const abrirModal = (proyeccion) => {
        setProyeccionSeleccionada(proyeccion);
        setShowModal(true);
    };

    const cerrarModal = () => {
        setShowModal(false);
        setProyeccionSeleccionada(null);
    };

    return (
        <div className="container-fluid p-4 fuente-playfair">
            <div className="row mb-4">
                <div className="col-12 text-center">
                    <h1 className="fw-bold">Última Proyección de Demanda</h1>
                </div>
            </div>

            <div className="row mb-5">
                <div className="col-md-6 text-center">
                    <h5>Proyección vs Demanda (Línea)</h5>
                    <LineChart width={400} height={300} data={data}>
                        <Line type="monotone" dataKey="demanda" stroke="#007bff" strokeWidth={3} />
                        <Line type="monotone" dataKey="proyeccion" stroke="#28a745" strokeWidth={3} />
                        <CartesianGrid stroke="#ccc" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                    </LineChart>
                </div>

                <div className="col-md-6 text-center">
                    <h5>Proyección por Mes (Barras)</h5>
                    <BarChart width={400} height={300} data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="demanda" fill="#007bff" />
                        <Bar dataKey="proyeccion" fill="#28a745" />
                    </BarChart>
                </div>
            </div>

            <div className="row mb-3">
                <div className="col-12">
                    <h2 className="fw-bold">Lista de Proyecciones</h2>
                </div>
            </div>

            <div className="row mb-4 align-items-end">
                <div className="col-md-4 mb-3">
                    <label className="form-label fw-bold">Fecha inicio</label>
                    <input
                        type="date"
                        className="form-control"
                        value={fechaInicio}
                        onChange={(e) => setFechaInicio(e.target.value)}
                    />
                </div>
                <div className="col-md-4 mb-3">
                    <label className="form-label fw-bold">Fecha fin</label>
                    <input
                        type="date"
                        className="form-control"
                        value={fechaFin}
                        onChange={(e) => setFechaFin(e.target.value)}
                    />
                </div>
                <div className="col-md-4 mb-3 text-center">
                    <button className="btn btn-success me-2" onClick={filtrar}>
                        Filtrar
                    </button>
                    <button className="btn btn-secondary" onClick={limpiar}>
                        Limpiar
                    </button>
                </div>
            </div>

            <div className="row">
                <div className="col-12">
                    <table className="table table-striped table-bordered text-center">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Nombre Empleado</th>
                                <th>Código de Proyección</th>
                                <th>Fecha de Registro</th>
                                <th>Estado</th>
                                <th>Opciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {proyecciones.map((p) => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td>{p.empleado}</td>
                                    <td>{p.codigo}</td>
                                    <td>{p.fecha}</td>
                                    <td>
                                        {p.estado === "Aprobado" && (
                                            <span className="badge bg-success">{p.estado}</span>
                                        )}
                                        {p.estado === "Pendiente" && (
                                            <span className="badge bg-warning text-dark">{p.estado}</span>
                                        )}
                                        {p.estado === "Rechazado" && (
                                            <span className="badge bg-danger">{p.estado}</span>
                                        )}
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={() => abrirModal(p)}
                                        >
                                            Ver detalles
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && proyeccionSeleccionada && (
                <div
                    className="modal show fade"
                    style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content shadow-lg border-0 rounded-4">

                            <div className="modal-header justify-content-center text-black rounded-top-4">
                                <h5 className="modal-title fw-bold text-center">
                                    Detalles de Proyección
                                </h5>
                            </div>

                            <div className="modal-body">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <p className="mb-1 text-muted">ID</p>
                                        <h6 className="fw-semibold">{proyeccionSeleccionada.id}</h6>
                                    </div>
                                    <div className="col-md-6">
                                        <p className="mb-1 text-muted">Empleado</p>
                                        <h6 className="fw-semibold">{proyeccionSeleccionada.empleado}</h6>
                                    </div>
                                    <div className="col-md-6">
                                        <p className="mb-1 text-muted">Código</p>
                                        <h6 className="fw-semibold">{proyeccionSeleccionada.codigo}</h6>
                                    </div>
                                    <div className="col-md-6">
                                        <p className="mb-1 text-muted">Fecha Registro</p>
                                        <h6 className="fw-semibold">{proyeccionSeleccionada.fecha}</h6>
                                    </div>
                                    <div className="col-12">
                                        <p className="mb-1 text-muted">Estado</p>
                                        <span
                                            className={`badge px-3 py-2 rounded-pill ${proyeccionSeleccionada.estado === "Activo"
                                                ? "bg-success"
                                                : "bg-danger"
                                                }`}
                                        >
                                            {proyeccionSeleccionada.estado}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer border-0">
                                <button
                                    className="btn btn-outline-secondary rounded-pill px-4"
                                    onClick={cerrarModal}
                                >
                                    Cerrar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
