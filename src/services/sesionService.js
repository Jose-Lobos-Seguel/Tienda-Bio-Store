export function guardarSesion(token, usuario) {
    localStorage.setItem("token", token);
    localStorage.setItem("usuario", JSON.stringify(usuario));
}

export function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
}

export function obtenerSesion() {
    return JSON.parse(localStorage.getItem("usuario") || "null");
}

export function obtenerToken() {
    return localStorage.getItem("token");
}