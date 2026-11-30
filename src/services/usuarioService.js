import { getApi, postApi } from "./api";

export function listarUsuarios() {
    return getApi("/api/usuarios");
}

export async function iniciarSesion(email, password) {
    const valido = await postApi("/api/usuarios/login", { email: email, password: password });
    if (valido != true) {
        throw new Error("Correo o contraseña incorrectos");
    }
    return getApi("/api/usuarios/correo/" + encodeURIComponent(email));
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