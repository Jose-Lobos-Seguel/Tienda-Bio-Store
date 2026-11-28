const API = "https://bio-store-backend.onrender.com"

async function pedir(ruta, opciones) {
    let respuesta;
    try {
        respuesta = await fetch(API + ruta, opciones);
    } catch (e) {
        throw new Error("No se pudo conectar con el servidor");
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
        body: datos !== undefined ? JSON.stringify(datos) : undefined,
    });
}

export function delApi(ruta) {
    return pedir(ruta, { method: "DELETE" });
}