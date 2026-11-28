import { useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import Text from "../components/atoms/Text";

function PagoError() {
    const navigate = useNavigate();

    return (
        <Container className="my-5">
            <div className="caja caja-pago">
                <Text variant="h2">No se pudo realizar el pago</Text>
                <Text>La tarjeta fue rechazada, ningun cobro se a realizado</Text>
                <Button className="btn" onClick={() => navigate("/pago")}>
                    Volver a realizar el pago
                </Button>
                <Button className="btn" onClick={() => navigate("/carrito")}>
                    Volver al carrito
                </Button>
            </div>
        </Container>
    );
}

export default PagoError;