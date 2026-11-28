import { getApi, postApi } from "./api";

export function listarUsuarios() {
    return getApi("/api/usuarios");
}

export function iniciarSesion(email, password) {
    return postApi("/api/usuarios/login", { email: email, password: password });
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