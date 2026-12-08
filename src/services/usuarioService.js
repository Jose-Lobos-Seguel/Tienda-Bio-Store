import { getApi, postApi } from "./api";
import { cerrarSesion } from "./sesionService";

export function listarUsuarios() {
    return getApi("/api/usuarios");
}

export async function iniciarSesion(email, password) {
    const respuesta = await postApi("/api/usuarios/login", { email: email, password: password });
    localStorage.setItem("token", respuesta.token);

    try {
        const u = await getApi("/api/usuarios/correo/" + encodeURIComponent(email));

        return {
            token: respuesta.token,
            usuario: {
                id: u.id,
                nombre: u.nombre,
                email: u.email,
                rolId: u.rolId,
                nombreRol: u.nombreRol,
            },
        };
    } catch (e) {
        cerrarSesion();
        throw e;
    }
}

export function crearUsuario(datos) {
    return postApi("/api/usuarios", {
        nombre: datos.nombre,
        email: datos.email,
        password: datos.password,
        numeroTelefonico: datos.numeroTelefonico,
        rolId: Number(datos.rolId),
    });
}