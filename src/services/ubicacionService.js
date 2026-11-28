import { getApi } from "./api";

export function listarRegiones() {
    return getApi("/api/regiones");
}

export function listarComunas() {
    return getApi("/api/comunas");
}