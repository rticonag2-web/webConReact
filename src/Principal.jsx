import { Link, Outlet } from "react-router-dom";

export default function Principal() {
    return (
        <div className="container-fluid min-vh-100 d-flex flex-column py-2">
            <header className="layout-header text-center py-3 rounded">
                <h1>Portal Navideño</h1>
            </header>

            <nav className="navbar navbar-expand layout-nav my-2 rounded px-3">
                <ul className="navbar-nav mx-auto gap-3">
                    <li className="nav-item">
                        <Link className="nav-link" to="/">Inicio</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/carrusel">Carrusel</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/galeria">Galería</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/interactivo">Interactivo</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/extra">Extra</Link>
                    </li>
                </ul>
            </nav>

            <div className="row flex-grow-1 g-3 my-1">
                <main className="col-md-9">
                    <div className="layout-main h-100 p-3">
                        <Outlet />
                    </div>
                </main>

                <aside className="col-md-3">
                    <div className="layout-aside h-100 p-3">
                        <h5>Redes Sociales</h5>
                        <ul className="list-unstyled mb-0">
                            <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
                            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
                            <li><a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
                        </ul>
                    </div>
                </aside>
            </div>

            <footer className="layout-footer text-center py-2 mt-2 rounded">
                <p className="mb-0">Rodrigo Ticona Galarza</p>
            </footer>
        </div>
    );
}