import { getApi, postApi, putApi, delApi } from "./api";

function aTienda(p) {
    let imagen = "";
    if (p.imagenes && p.imagenes.length > 0) {
        imagen = p.imagenes[0];
    }

    return {
        id: p.id,
        name: p.nombreProducto,
        description: p.descripcionProducto,
        price: Number(p.precioProducto),
        stock: p.stockProducto,
        image: imagen,
        category: p.nombreFranquicia,
        franquiciaId: p.franquiciaId,
        activo: p.productoActivo,
    };
}

function aBackend(p) {
    return {
        nombreProducto: p.name,
        descripcionProducto: p.description,
        precioProducto: Number(p.price),
        stockProducto: Number(p.stock),
        productoActivo: true,
        franquiciaId: Number(p.franquiciaId),
        imagenes: [p.image],
    };
}

export async function listarProductos() {
    const lista = await getApi("/api/productos");
    const productos = [];
    for (const p of lista) {
        productos.push(aTienda(p));
    }
    return productos;
}

export async function obtenerProducto(id) {
    const p = await getApi("/api/productos/" + id);
    return aTienda(p);
}

export function crearProducto(p) {
    return postApi("/api/productos", aBackend(p));
}

export function actualizarProducto(id, p) {
    return putApi("/api/productos/" + id, aBackend(p));
}

export function eliminarProducto(id) {
    return delApi("/api/productos/" + id);
}