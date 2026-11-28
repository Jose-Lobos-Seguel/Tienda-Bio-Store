import { getApi, postApi, patchApi, delApi } from "./api";

export function obtenerCarritoPorUsuario(usuarioId) {
    return getApi("/api/carritos/usuario/" + usuarioId);
}

export function agregarItemACarrito(usuarioId, item) {
    return postApi("/api/carritos/usuario/" + usuarioId + "/items", {
        productoId: item.productoId,
        cantidad: item.cantidad ?? 1,
    });
}

export function eliminarItemDeCarrito(usuarioId, itemId) {
    return delApi("/api/carritos/usuario/" + usuarioId + "/items/" + itemId);
}

export function vaciarCarritoUsuario(usuarioId) {
    return delApi("/api/carritos/usuario/" + usuarioId + "/vaciar");
}

export function listarItemsPorCarritoId(carritoId) {
    return getApi("/api/items-carrito/carrito/" + carritoId);
}

export function actualizarCantidadItem(itemId, cantidad) {
    return patchApi("/api/items-carrito/" + itemId + "/cantidad?cantidad=" + cantidad);
}