import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PaginaPrincipal from "./InicioSesion/PaginaPrincipal.jsx";
import Login from "./InicioSesion/Login.jsx";
import MenuInicio from "./MenuInicio/MenuInicio.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PaginaPrincipal />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Menu/*" element={<MenuInicio />} />
      </Routes>
    </Router>
  );
}

export default App;
