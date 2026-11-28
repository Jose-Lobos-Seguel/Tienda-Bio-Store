import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import { iniciarSesion } from "../services/usuarioService";
import Text from "../components/atoms/Text"

function Login() {
    const navigate = useNavigate();
    const [correo, setCorreo] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (event) => {
    event.preventDefault();

    if (correo == "" || contraseña == "") {
        setError("Completa todos los campos");
        return;
    }

    try {
        const datos = await iniciarSesion(correo, contraseña);

        localStorage.setItem("usuario", JSON.stringify({
            id: datos.id,
            nombre: datos.nombre,
            email: datos.email,
            nombreRol: datos.nombreRol,
            rolId: datos.rolId,
        }));

        if (datos.rolId == "admin") {
            navigate("/admin");
        } else {
            navigate("/");
        }
    } catch (e) {
        setError(e.message);
    }
};

    return (
        <Container className="my-5">
        <div className="caja">
            <Text variant="h2">Iniciar sesión</Text>
            <form onSubmit={handleLogin} className="login-form">
            <input
                type="text"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />
            <input
                type="password"
                placeholder="Contraseña"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
            />

            {error && <p className="login-error">{error}</p>}

            <Button type="submit" className="btn">Entrar</Button>
            <Text>No tienes cuenta? <Link to="/registro">Crear cuenta</Link></Text>
            </form>
        </div>
        </Container>
    );
}

export default Login;