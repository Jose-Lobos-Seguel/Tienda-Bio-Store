import { getApi, postApi } from "./api";

export function listarDireccionesPorUsuario(usuarioId) {
    return getApi("/api/direcciones/usuario/" + usuarioId);
}

export function crearDireccion(datos) {
    return postApi("/api/direcciones", {
        nombreCalle: datos.calle,
        numeroVivienda: datos.numero,
        tipoVivienda: datos.complemento || "Casa",
        referencia: datos.referencia || "Sin referencia",
        comunaId: Number(datos.comunaId),
        usuarioId: Number(datos.usuarioId),
    });
}