import { obtenerToken, cerrarSesion } from "./sesionService";

const API = "https://bio-store-backend.onrender.com";

async function pedir(ruta, opciones) {
    const configuracion = opciones || {};
    const cabeceras = configuracion.headers || {};

    const token = obtenerToken();
    if (token) {
        cabeceras["Authorization"] = "Bearer " + token;
    }
    configuracion.headers = cabeceras;

    let respuesta;
    try {
        respuesta = await fetch(API + ruta, configuracion);
    } catch (e) {
        throw new Error("No se pudo conectar con el servidor");
    }

    if (respuesta.status == 401 && token) {
        cerrarSesion();
        throw new Error("Tu sesión expiró, inicia sesión de nuevo");
    }

    if (respuesta.status == 403) {
        throw new Error(token ? "No tienes el permiso para realizar esta accion" : "Inicia sesión para continuar");
    }

    if (respuesta.status == 204) {
        return null;
    }

    let datos = null;
    try {
        datos = await respuesta.json();
    } catch (e) {
        datos = null;
    }

    if (!respuesta.ok) {
        const mensaje = (datos && (datos.mensaje || datos.message)) || "Error en la solicitud";
        throw new Error(mensaje);
    }
    return datos;
}

export function getApi(ruta) {
    return pedir(ruta);
}

export function postApi(ruta, datos) {
    return pedir(ruta, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
    });
}

export function putApi(ruta, datos) {
    return pedir(ruta, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
    });
}

export function patchApi(ruta, datos) {
    return pedir(ruta, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: datos != undefined ? JSON.stringify(datos) : undefined,
    });
}

export function delApi(ruta) {
    return pedir(ruta, { method: "DELETE" });
}