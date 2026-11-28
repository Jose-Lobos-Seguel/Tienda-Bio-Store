import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import { crearUsuario } from "../services/usuarioService";
import { listarRoles } from "../services/rolService";
import Text from "../components/atoms/Text";

function Registro() {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [repetir, setRepetir] = useState("");
    const [rolId, setRolId] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        listarRoles().then((roles) => {
            for (const r of roles) {
                if (r.nombreRol == "usuario") {
                    setRolId(r.id);
                }
            }
        });
    }, []);

    const handleRegistro = async (event) => {
        event.preventDefault();

        if (nombre == "" || correo == "" || telefono == "" || contraseña == "") {
            setError("Completa todos los campos");
            return;
        }
        if (!correo.includes("@")) {
            setError("Correo inválido");
            return;
        }
        if (telefono.length != 8) {
            setError("El teléfono debe tener 8 dígitos");
            return;
        }
        if (contraseña.length < 8 || contraseña.length > 30) {
            setError("La contraseña debe tener entre 8 y 30 caracteres");
            return;
        }
        if (contraseña != repetir) {
            setError("Las contraseñas no coinciden");
            return;
        }
        if (rolId == "") {
            setError("No se pudo cargar el rol, intenta de nuevo");
            return;
        }

        try {
            await crearUsuario({
                nombre: nombre,
                email: correo,
                password: contraseña,
                numeroTelefonico: telefono,
                rolId: rolId,
            });
            alert("Cuenta creada. Ahora puedes iniciar sesión");
            navigate("/login");
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <Container className="my-5">
            <div className="caja">
                <Text variant="h2">Crear cuenta</Text>
                <form onSubmit={handleRegistro} className="login-form">
                    <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    />
                    <input
                    type="text"
                    placeholder="Correo"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    />
                    <input
                    type="text"
                    placeholder="Teléfono (8 dígitos)"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    />
                    <input
                    type="password"
                    placeholder="Contraseña"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                    />
                    <input
                    type="password"
                    placeholder="Repetir contraseña"
                    value={repetir}
                    onChange={(e) => setRepetir(e.target.value)}
                    />

                    {error && <Text className="login-error">{error}</Text>}

                    <Button type="submit" className="btn">Registrarme</Button>
                </form>
            </div>
        </Container>
    );
}

export default Registro;