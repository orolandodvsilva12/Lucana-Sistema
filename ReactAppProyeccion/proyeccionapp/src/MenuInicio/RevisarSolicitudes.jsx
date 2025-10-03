import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function EstadisticasProyeccion() {
    const [form, setForm] = useState({ empleado: "" });
    const [resultados, setResultados] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleBuscar = () => {
        // Aquí deberías hacer el fetch a tu API
        // Por ahora simulo datos de prueba:
        setResultados([
            {
                id: 1,
                empleado: form.empleado || "Juan Pérez",
                codigo: "PROY-001",
                fecha: "2025-09-30",
                estado: "Aprobado",
            },
        ]);
    };

    const handleLimpiar = () => {
        setForm({ empleado: "" });
        setResultados([]);
    };

    return (
        <div className="container-fluid p-4">
            <h1 className="mb-4 text-center">Aprobación de solicitudes</h1>

            <fieldset className="border p-3 rounded">
                <legend className="w-auto px-2">Filtros de búsqueda</legend>

                <div className="row mb-3">
                    <div className="col-6"></div>
                    <div className="col-6 text-end">
                        <a
                            href="/otra-pagina"
                            className="btn"
                            style={{ background: "#C4C4C4" }}
                        >
                            Historial de solicitudes
                        </a>
                    </div>
                </div>

                <div className="row mb-3">
                    <div className="col-12 d-flex flex-column align-items-center">
                        <label className="form-label text-center">Nombre empleado</label>
                        <input
                            type="text"
                            className="form-control w-50"
                            placeholder="Ingrese el nombre del empleado"
                            name="empleado"
                            value={form.empleado}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col d-flex justify-content-center gap-3">
                        <button
                            className="btn text-white"
                            style={{ background: "#8CDE66" }}
                            onClick={handleBuscar}
                        >
                            Buscar
                        </button>
                        <button
                            className="btn text-white"
                            style={{ background: "#E95976" }}
                            onClick={handleLimpiar}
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
                                        <button className="btn btn-sm btn-primary">
                                            Ver
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No hay resultados</p>
                )}
            </div>
        </div>
    );
}
