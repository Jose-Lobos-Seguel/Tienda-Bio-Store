import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import Text from "../components/atoms/Text";
import {
  obtenerCarritoPorUsuario,
  listarItemsPorCarritoId,
  eliminarItemDeCarrito,
  actualizarCantidadItem,
} from "../services/carritoService";
import { listarProductos } from "../services/productoService";

function Carrito() {
    const navigate = useNavigate();
    const usuario = JSON.parse(localStorage.getItem("usuario") || "null");
    const usuarioId = usuario?.id;
    const [items, setItems] = useState([]);
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState("");

    async function cargarDatos() {
        if (!usuarioId) return;
        try {
        setError("");
        const carrito = await obtenerCarritoPorUsuario(usuarioId);
        const listaItems = await listarItemsPorCarritoId(carrito.id);
        const listaProductos = await listarProductos();
        setItems(listaItems || []);
        setProductos(listaProductos || []);
        } catch (e) {
        setError(e.message || "Error al cargar el carrito");
        }
    }

    useEffect(() => {
        cargarDatos();
    }, [usuarioId]);

    async function handleEliminar(itemId) {
        try {
        await eliminarItemDeCarrito(usuarioId, itemId);
        cargarDatos();
        } catch (e) {
        setError(e.message || "No se pudo eliminar");
        }
    }

    async function handleCantidad(itemId, cantidad) {
        try {
        if (cantidad <= 0) {
            await eliminarItemDeCarrito(usuarioId, itemId);
        } else {
            await actualizarCantidadItem(itemId, cantidad);
        }
        cargarDatos();
        } catch (e) {
        setError(e.message || "No se pudo actualizar");
        }
    }

    const filas = items
        .map((item) => {
        const prod = productos.find((p) => p.id === item.productoId);
        if (!prod) return null;
        const precio = prod.price ?? prod.precio ?? 0;
        return {
            id: item.id,
            nombre: prod.name ?? prod.nombre ?? "Producto",
            precio,
            cantidad: item.cantidad,
            subtotal: precio * item.cantidad,
        };
        })
        .filter(Boolean);

    const total = filas.reduce((acc, f) => acc + f.subtotal, 0);

    if (!usuarioId) {
        return (
        <Container className="my-5">
            <Text variant="h1">Carrito</Text>
            <Text>Inicia sesión para ver tu carrito.</Text>
        </Container>
        );
    }

    return (
        <Container className="my-5">
        <Text variant="h2">Carrito</Text>
        {error && <Text>{error}</Text>}

        <table className="carrito-tabla">
            <thead>
            <tr>
                <Text variant="th">Productos</Text>
                <Text variant="th">Precio</Text>
                <Text variant="th">Cantidad</Text>
                <Text variant="th">Eliminar</Text>
            </tr>
            </thead>
            <tbody>
            {filas.length === 0 ? (
                <tr>
                <Text variant="th" colSpan="4">No hay productos en el carrito</Text>
                </tr>
            ) : (
                filas.map((f) => (
                <tr key={f.id}>
                    <Text variant="td">{f.nombre}</Text>
                    <Text variant="td">${f.precio}</Text>
                    <Text variant="td">
                    <Button className="btn" onClick={() => handleCantidad(f.id, f.cantidad - 1)}>-</Button>
                    {" "}{f.cantidad}{" "}
                    <Button className="btn" onClick={() => handleCantidad(f.id, f.cantidad + 1)}>+</Button>
                    </Text>
                    <Text variant="td">
                    <Button className="btn" onClick={() => handleEliminar(f.id)}>Eliminar</Button>
                    </Text>
                </tr>
                ))
            )}
            </tbody>
        </table>

        <Text variant="h2" className="carrito-total">Total: ${total}</Text>

        {filas.length > 0 && (
            <Button className="btn" onClick={() => navigate("/pago")}>Pagar</Button>
        )}
        </Container>
    );
}

export default Carrito;