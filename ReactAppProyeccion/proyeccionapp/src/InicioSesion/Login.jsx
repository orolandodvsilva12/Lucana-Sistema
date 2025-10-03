import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Login() {
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://localhost:44306/api/Auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombreUsuario: nombre,
          contraseña: password,
          rol: role,
        }),
      });

      const data = await response.json();
      console.log("Respuesta de la API:", data);

      if (!response.ok) {
        setError(data);
      } else {
        localStorage.setItem("usuario", JSON.stringify(data));
        navigate("/menu");
      }
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al iniciar sesión.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #27344E,#27344E, #465D8B",
        fontFamily: "'Merriweather', serif",
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          width: "380px",
          borderRadius: "20px",
          backgroundColor: "#1b263b",
          color: "#e0e1dd",
        }}
      >
        <h3 className="text-center mb-3" style={{ fontWeight: "700" }}>
          Iniciar Sesión
        </h3>

        <div className="text-center mb-4">
          <img
            src="https://picsum.photos/100"
            alt="Avatar de prueba"
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              border: "2px solid #415a77",
              padding: "5px",
            }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          {/* Usuario */}
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label fw-semibold">
              Nombre de Usuario
            </label>
            <input
              type="text"
              className="form-control"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingrese su nombre"
              style={{
                borderRadius: "10px",
                borderColor: "#415a77",
                backgroundColor: "#1b263b",
                color: "#e0e1dd",
              }}
              required
            />
          </div>

          {/* Contraseña */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Contraseña
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              style={{
                borderRadius: "10px",
                borderColor: "#415a77",
                backgroundColor: "#1b263b",
                color: "#e0e1dd",
              }}
              required
            />
          </div>

          {/* Rol */}
          <div className="mb-3">
            <label htmlFor="role" className="form-label fw-semibold">
              Rol
            </label>
            <select
              className="form-select"
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                borderRadius: "10px",
                borderColor: "#415a77",
                backgroundColor: "#1b263b",
                color: "#e0e1dd",
              }}
              required
            >
              <option value="">Selecciona un rol</option>
              <option value="Administrador">Administrador</option>
              <option value="Empleado">Empleado</option>
              <option value="Auditor">Auditor</option>
            </select>
          </div>

          {error && (
            <p className="text-center text-danger fw-semibold">{error}</p>
          )}

          <div className="d-grid mb-3">
            <button
              type="submit"
              className="btn"
              style={{
                backgroundColor: "#415a77",
                color: "#e0e1dd",
                fontWeight: "bold",
                borderRadius: "10px",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#556b8a")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#415a77")
              }
            >
              Ingresar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
