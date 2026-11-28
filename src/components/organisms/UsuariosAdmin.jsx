import { useState, useEffect } from "react";
import Text from "../atoms/Text";
import { listarUsuarios, crearUsuario } from "../../services/usuarioService";
import { listarRoles } from "../../services/rolService";

function UsuariosAdmin() {
    const [usuarios, setUsuarios] = useState([]);
    const [roles, setRoles] = useState([]);
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");
    const [password, setPassword] = useState("");
    const [rolId, setRolId] = useState("");
    const [error, setError] = useState("");

    const cargarUsuarios = () => {
        listarUsuarios().then((lista) => setUsuarios(lista));
    };

    useEffect(() => {
        cargarUsuarios();
        listarRoles().then((lista) => setRoles(lista));
    }, []);

    const handleCrear = async (event) => {
        event.preventDefault();

        if (nombre == "" || email == "" || telefono == "" || password == "" || rolId == "") {
            setError("Completa todos los campos");
            return;
        }
        if (!email.includes("@")) {
            setError("Correo inválido");
            return;
        }
        if (telefono.length != 8) {
            setError("El teléfono debe tener 8 dígitos");
            return;
        }
        if (password.length < 8 || password.length > 30) {
            setError("La contraseña debe tener entre 8 y 30 caracteres");
            return;
        }

        try {
        await crearUsuario({
            nombre: nombre,
            email: email,
            password: password,
            numeroTelefonico: telefono,
            rolId: rolId,
            });
            cargarUsuarios();
            setNombre("");
            setEmail("");
            setTelefono("");
            setPassword("");
            setRolId("");
            setError("");
            } catch (e) {
                setError(e.message);
            }
    };

    return (
        <div>
        <Text variant="h2">Usuarios</Text>

        <form onSubmit={handleCrear} className="login-form">
            <Text variant="h3">Nuevo usuario</Text>

            <input type="text" placeholder="Nombre" value={nombre}
            onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Correo" value={email}
            onChange={(e) => setEmail(e.target.value)} />
            <input type="text" placeholder="Teléfono (8 dígitos)" value={telefono}
            onChange={(e) => setTelefono(e.target.value)} />
            <input type="password" placeholder="Contraseña (8 a 30 caracteres)" value={password}
            onChange={(e) => setPassword(e.target.value)} />

            <select value={rolId} onChange={(e) => setRolId(e.target.value)}>
            <option value="">Selecciona un rol</option>
            {roles.map((r) => (
                <option key={r.id} value={r.id}>{r.nombreRol}</option>
            ))}
            </select>

            {error && <Text className="login-error">{error}</Text>}

            <button type="submit" className="btn">Crear usuario</button>
        </form>

        <table className="carrito-tabla">
            <thead>
                <tr>
                    <Text variant="th">Nº</Text>
                    <Text variant="th">Nombre</Text>
                    <Text variant="th">Correo</Text>
                    <Text variant="th">Rol</Text>
                </tr>
            </thead>
            <tbody>
                {usuarios.map((u) => (
                    <tr key={u.id}>
                    <Text variant="td">{u.id}</Text>
                    <Text variant="td">{u.nombre}</Text>
                    <Text variant="td">{u.email}</Text>
                    <Text variant="td">{u.nombreRol}</Text>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
    );
}

export default UsuariosAdmin;