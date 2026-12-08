import { getApi, postApi } from "./api";

export function listarUsuarios() {
    return getApi("/api/usuarios");
}

    export async function iniciarSesion(email, password) {
        const respuesta = await postApi("/api/usuarios/login", { email: email, password: password });

        if (!respuesta || !respuesta.token) {
            throw new Error("Correo o contraseña incorrectos");
        }

        return {
            token: respuesta.token,
            usuario: {
                id: respuesta.id,
                nombre: respuesta.nombre,
                email: respuesta.email,
                rolId: respuesta.rol,
                nombreRol: respuesta.nombreRol,
            },
        };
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