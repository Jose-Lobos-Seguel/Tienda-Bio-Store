import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import Text from "../components/atoms/Text";
import { obtenerVenta, listarDetallesDeVenta } from "../services/ventaService";

function PagoCorrecto() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [venta, setVenta] = useState(null);
    const [detalles, setDetalles] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        Promise.all([obtenerVenta(id), listarDetallesDeVenta(id)])
            .then(([ventaData, detallesData]) => {
                setVenta(ventaData);
                setDetalles(detallesData);
            })
            .catch(() => {
                setVenta(null);
                setDetalles([]);
            })
            .finally(() => setCargando(false));
    }, [id]);

    if (cargando) {
        return (
            <Container className="my-5">
                <Text>Cargando...</Text>
            </Container>
        );
    }

    if (!venta) {
        return (
            <Container className="my-5">
                <Text variant="h2">Orden no encontrada</Text>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <div className="caja caja-pago">
                <Text variant="h2">
                    Se ha realizado la compra con éxito. Su número de boleta: {venta.id}
                </Text>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Producto (ID)</th>
                            <th>Cantidad</th>
                            <th>Precio unitario</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {detalles.map((d) => (
                            <tr key={d.id}>
                                <td>{d.productoId}</td>
                                <td>{d.cantidad}</td>
                                <td>${d.precioUnitario}</td>
                                <td>${d.subtotal}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <Text className="carrito-total">Total: ${venta.total}</Text>
                <Button className="btn" onClick={() => navigate("/products")}>
                    Seguir comprando
                </Button>
            </div>
        </Container>
    );
}

export default PagoCorrecto;