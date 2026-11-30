import { getApi, postApi, putApi, delApi } from "./api";

function aTienda(p, imagen) {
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
    };
}

async function obtenerImagen(productoId) {
    try {
        const imagenes = await getApi("/api/imagenes/producto/" + productoId);
        if (imagenes && imagenes.length > 0) {
            return imagenes[0].urlImagen;
        }
    } catch (e) {
    }
    return "";
}

export async function listarProductos() {
    const lista = await getApi("/api/productos");
    const productos = [];
    for (const p of lista) {
        const imagen = await obtenerImagen(p.id);
        productos.push(aTienda(p, imagen));
    }
    return productos;
}

export async function obtenerProducto(id) {
    const p = await getApi("/api/productos/" + id);
    const imagen = await obtenerImagen(p.id);
    return aTienda(p, imagen);
}

export async function crearProducto(p) {
    const nuevo = await postApi("/api/productos", aBackend(p));
    if (p.image) {
        await postApi("/api/imagenes", {
            urlImagen: p.image,
            textoAlternativo: p.name,
            productoId: nuevo.id,
        });
    }
    return nuevo;
}

export function crearImagen(productoId, url, nombre) {
    return postApi("/api/imagenes", {
        urlImagen: url,
        textoAlternativo: nombre,
        productoId: productoId,
    });
}

export function actualizarProducto(id, p) {
    return putApi("/api/productos/" + id, aBackend(p));
}

export function eliminarProducto(id) {
    return delApi("/api/productos/" + id);
}