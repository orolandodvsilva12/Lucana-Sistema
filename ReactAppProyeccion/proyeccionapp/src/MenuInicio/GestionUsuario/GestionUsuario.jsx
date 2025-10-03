import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function GestionUsuarios() {
const [form, setForm] = useState({
nombreCompleto: "",
estado: "",
});

const [resultados, setResultados] = useState([
    {
        id: 1,
        CodigoUsuario: "DSO2025955" ,
        nombreCompleto: "Orlando Edizon Del Villar Silva",
        Correo: "orlando@email.com",
        Rol: "Administrador",
        fecha: "2025-09-01",
        estado: "Habilitado",
    },
    {
        id: 2,
        CodigoUsuario: "DSO2025955" ,
        nombreCompleto: "Orlando Edizon Del Villar Silva",
        Correo: "orlando@email.com",
        Rol: "Administrador",
        fecha: "2025-09-01",
        estado: "Habilitado",
    },
    {
        id: 3,
        CodigoUsuario: "DSO2025955" ,
        nombreCompleto: "Orlando Edizon Del Villar Silva",
        Correo: "orlando@email.com",
        Rol: "Administrador",
        fecha: "2025-09-01",
        estado: "Habilitado",
    },
]);

const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
};

const limpiar = () => {
    setForm({
        nombreInsumo: "",
        estado: "",
    });
    setResultados([]);
};

const buscarInsumos = () => {
    console.log("Buscando con filtros:", form);
};

return (
    <div className="container-fluid p-4">
        <h1 className="mb-4 text-center">Gestión y administracion de usuarios</h1>

        <fieldset className="border p-3 rounded">
            <legend className="w-auto px-2">Filtros</legend>

            <div className="row mb-3">
                <div className="col-6">
                    <label className="form-label">Nombre insumo</label>
                    <input
                        type="text"
                        className="form-control"
                        name="nombreInsumo"
                        value={form.nombreInsumo}
                        onChange={handleChange}
                        placeholder="Ingrese el nombre del insumo"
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
                        <option value="Pendiente de aprobación">Pendiente de aprobación</option>
                        <option value="Pendiente de elaboración">Pendiente de elaboración</option>
                    </select>
                </div>
            </div>

            <div className="row">
                <div className="col d-flex justify-content-center gap-3">
                    <button
                        className="btn text-white"
                        onClick={buscarInsumos}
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
                            <th>Codigo de usuario</th>
                            <th>Nombre completo</th>
                            <th>Rol</th>
                            <th>Fecha Registro</th>
                            <th>Estado</th>
                            <th>Opción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resultados.map((r, index) => (
                            <tr key={r.id}>
                                <td>{index + 1}</td>
                                <td>{r.CodigoUsuario}</td>
                                <td>{r.nombreCompleto}</td>
                                <td>{r.Rol}</td>
                                <td>{r.fecha}</td>
                                <td>{r.estado}</td>
                                <td>
                                    <button className="btn btn-sm btn-info me-1">Ver</button>
                                    <button className="btn btn-sm btn-warning me-1">Editar</button>
                                    <button className="btn btn-sm btn-danger">Inhabilitar</button>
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
