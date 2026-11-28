import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import Text from "../components/atoms/Text";
import { obtenerVenta } from "../services/ventaService";

function PagoCorrecto() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [venta, setVenta] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        obtenerVenta(id)
        .then((data) => setVenta(data))
        .catch(() => setVenta(null));
        }, [id]);

    if (!venta) {
        return (
        <Container className="my-5">
            <Text variant="h2">Orden no encontrada</Text>
        </Container>
        );
    }

    useEffect(() => {
        obtenerVenta(id)
            .then((data) => {
                setVenta(data);
                setCargando(false);
            })
            .catch(() => {
                setVenta(null);
                setCargando(false);
            });
    }, [id]);

    if (cargando) {
        return (
            <Container className="my-5">
                <Text>Cargando</Text>
            </Container>
        );
    }

    return (
        <Container className="my-5">
        <div className="caja caja-pago">
            <Text variant="h2">
            Se ha realizado la compra con exito, Su numero de boleta: {venta.id}
            </Text>
            <Text className="carrito-total">Total: ${venta.total}</Text>
            <Button className="btn" onClick={() => navigate("/products")}>
            Seguir comprando
            </Button>
        </div>
        </Container>
    );
}

export default PagoCorrecto;