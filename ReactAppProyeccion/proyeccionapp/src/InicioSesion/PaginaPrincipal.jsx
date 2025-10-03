import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Carousel } from "react-bootstrap";
import "./PaginaPrincipal.css";

function PaginaPrincipal() {
    return (
        <div className="PaginaPrincipal container-fluid min-vh-100 d-flex flex-column">
            <div className="row py-3 align-items-center">
                <div className="col-3 d-flex align-items-center">
                    <img
                        src="https://picsum.photos/180/50?grayscale"
                        alt="Logo"
                        style={{ height: "50px", borderRadius: "8px" }}
                    />
                </div>
                <div className="col d-flex justify-content-end gap-3">
                    <Link to="/login">
                        <button className="btn-custom">Iniciar sesion</button>
                    </Link>
                    <Link to="/registro">
                        <button className="btn-custom">Registro</button>
                    </Link>
                    <Link to="/acerca">
                        <button className="btn-custom">Acerca</button>
                    </Link>
                    <Link to="/contacto">
                        <button className="btn-custom">Contacto</button>
                    </Link>
                </div>
            </div>
            
            <div className="row flex-grow-1 align-items-center">
                <div className="col-6 text-white text-center">
                    <h1 className="titulo fw-bold mb-3">Bienvenido a proyeccion Lucana</h1>
                    <p className="subtitulo mb-4">
                        Gestiona tus proyecciones de manera simple, segura y eficaz.
                    </p>
                    <Link to="/login" className="btn btn-lg btn-light fw-semibold px-4">
                        Iniciar Sesión
                    </Link>
                </div>
                
                <div className="col-6">
                    <Carousel>
                        <Carousel.Item>
                            <img
                                className="d-block w-100 rounded-3"
                                src="https://picsum.photos/600/300?random=1"
                                alt="Imagen 1"
                            />
                        </Carousel.Item>
                        <Carousel.Item>
                            <img
                                className="d-block w-100 rounded-3"
                                src="https://picsum.photos/600/300?random=2"
                                alt="Imagen 2"
                            />
                        </Carousel.Item>
                        <Carousel.Item>
                            <img
                                className="d-block w-100 rounded-3"
                                src="https://picsum.photos/600/300?random=3"
                                alt="Imagen 3"
                            />
                        </Carousel.Item>
                    </Carousel>
                </div>
            </div>
        </div>
    );
}

export default PaginaPrincipal;