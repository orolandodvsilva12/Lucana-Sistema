import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function SolicitudProyeccion() {
  const [formData, setFormData] = useState({
    nombre: "",
    fechaInicio: "",
    fechaFin: "",
    descripcion: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos de la solicitud:", formData);
    alert("Solicitud enviada correctamente");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#0a2342" }} 
    >
      <div className="col-lg-8 col-md-10 w-100 bg-white rounded-4 shadow-lg">
        <div
          className="p-4"
          style={{ backgroundColor: "#102a43", color: "white" }}
        >
          <h2 className="mb-0">Solicitud de Proyección</h2>
          <p className="mb-0 text-light small">
            Completa el formulario para registrar tu solicitud
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="mb-3">
            <label className="form-label fw-semibold">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="form-control"
              placeholder="Ingresa tu nombre"
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Fecha inicio</label>
              <input
                type="date"
                name="fechaInicio"
                value={formData.fechaInicio}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Fecha fin</label>
              <input
                type="date"
                name="fechaFin"
                value={formData.fechaFin}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Descripción</label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              className="form-control"
              rows="4"
              placeholder="Descripción breve de la proyección"
            ></textarea>
          </div>

          <div className="text-end">
            <button
              type="submit"
              className="btn text-white fw-semibold px-4"
              style={{ backgroundColor: "#0a2342" }}
            >
              Enviar Solicitud
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
