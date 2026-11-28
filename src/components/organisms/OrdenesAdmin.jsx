import { useState, useEffect } from "react";
import Button from "../atoms/Button";
import Text from "../atoms/Text";
import { listarVentas, listarDetallesDeVenta } from "../../services/ventaService";
import { listarProductos } from "../../services/productoService";
import { listarUsuarios } from "../../services/usuarioService";

function OrdenesAdmin() {
    const [ventas, setVentas] = useState([]);
    const [productos, setProductos] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [seleccionada, setSeleccionada] = useState(null);
    const [detalles, setDetalles] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        listarVentas()
            .then((lista) => setVentas(lista))
            .catch((e) => setError(e.message));
        listarProductos().then((lista) => setProductos(lista));
        listarUsuarios().then((lista) => setUsuarios(lista));
    }, []);

    const nombreDeUsuario = (id) => {
        for (const u of usuarios) {
            if (u.id == id) {
                return u.nombre;
        }
        }
        return "Usuario " + id;
    };

    const nombreDeProducto = (id) => {
        for (const p of productos) {
            if (p.id == id) {
                return p.name;
        }
        }
        return "Producto " + id;
    };

    const handleVerBoleta = async (venta) => {
        try {
        const lista = await listarDetallesDeVenta(venta.id);
            setDetalles(lista);
            setSeleccionada(venta);
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <div>
        <Text variant="h2">Órdenes</Text>

        {error && <Text className="login-error">{error}</Text>}

        {ventas.length == 0 ? (
            <Text>Todavía no hay órdenes</Text>
        ) : (
            <table className="carrito-tabla">
            <thead>
                <tr>
                <Text variant="th">Nº</Text>
                <Text variant="th">Cliente</Text>
                <Text variant="th">Total</Text>
                <Text variant="th">Boleta</Text>
                </tr>
            </thead>
            <tbody>
                {ventas.map((venta) => (
                <tr key={venta.id}>
                    <Text variant="td">{venta.id}</Text>
                    <Text variant="td">{nombreDeUsuario(venta.usuarioId)}</Text>
                    <Text variant="td">${venta.total}</Text>
                    <Text variant="td">
                    <Button className="btn" onClick={() => handleVerBoleta(venta)}>
                        Ver boleta
                    </Button>
                    </Text>
                </tr>
                ))}
            </tbody>
            </table>
        )}

        {seleccionada && (
            <div className="caja caja-pago">
            <Text variant="h3">Boleta Nº {seleccionada.id}</Text>
            <Text>Cliente: {nombreDeUsuario(seleccionada.usuarioId)}</Text>

            <table className="carrito-tabla">
                <thead>
                <tr>
                    <Text variant="th">Producto</Text>
                    <Text variant="th">Cantidad</Text>
                    <Text variant="th">Precio unitario</Text>
                    <Text variant="th">Subtotal</Text>
                </tr>
                </thead>
                <tbody>
                {detalles.map((d) => (
                    <tr key={d.id}>
                    <Text variant="td">{nombreDeProducto(d.productoId)}</Text>
                    <Text variant="td">{d.cantidad}</Text>
                    <Text variant="td">${d.precioUnitario}</Text>
                    <Text variant="td">${d.subtotal}</Text>
                    </tr>
                ))}
                </tbody>
            </table>

            <Text className="carrito-total">Total: ${seleccionada.total}</Text>
            <Button className="btn" onClick={() => setSeleccionada(null)}>
                Cerrar boleta
            </Button>
            </div>
        )}
        </div>
    );
}

export default OrdenesAdmin;