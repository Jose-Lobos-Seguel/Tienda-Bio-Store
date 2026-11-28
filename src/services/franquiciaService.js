import { getApi } from "./api";

export function listarFranquicias() {
    return getApi("/api/franquicias");
}