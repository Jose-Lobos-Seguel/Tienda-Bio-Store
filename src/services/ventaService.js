import { getApi, postApi } from "./api";

export function comprar(usuarioId, direccionId) {
    const query = direccionId ? `?direccionId=${direccionId}` : "";
    return postApi(`/api/ventas/comprar/${usuarioId}${query}`);
}

export function listarVentas() {
    return getApi("/api/ventas");
}

export function obtenerVenta(id) {
    return getApi(`/api/ventas/${id}`);
}

export function listarDetallesDeVenta(ventaId) {
    return getApi(`/api/detalles-venta/venta/${ventaId}`);
}