import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import NavLink from "../atoms/NavLink.jsx";
import Button from "../atoms/Button.jsx";
import { obtenerSesion, cerrarSesion } from "../../services/sesionService";

function NavMenu() {
    const navigate = useNavigate();
    useLocation();
    const usuario = obtenerSesion();

    const handleSalir = () => {
        cerrarSesion();
        navigate("/login");
    };

    return(
        <nav className="molecule-nav-menu">
            <NavLink href="/inicio">Inicio</NavLink>
            <NavLink href="/products">Productos</NavLink>
            <NavLink href="/nosotros">Nosotros</NavLink>
            <NavLink href="/carrito">Carrito</NavLink>
            {usuario && usuario.rolId == 2 && <NavLink href="/admin">Admin</NavLink>}
            {usuario ? (
                <Button className="btn" onClick={handleSalir}>Cerrar sesion</Button>
            ) : (
                <NavLink href="/login">Iniciar sesion</NavLink>
            )}
        </nav>
    );
}

export default NavMenu;