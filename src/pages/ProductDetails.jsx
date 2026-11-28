import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Image from "../components/atoms/Image";
import Button from "../components/atoms/Button";
import Text from "../components/atoms/Text";
import { obtenerProducto } from "../services/productoService";
import { agregarItemACarrito } from "../services/carritoService";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        obtenerProducto(id)
            .then((p) => setProduct(p))
            .catch(() => setProduct(null));
    }, [id]);

    useEffect(() => {
    obtenerProducto(id)
        .then((p) => {
            setProduct(p);
            setCargando(false);
        })
        .catch(() => {
            setProduct(null);
            setCargando(false);
        });
}, [id]);

    if (!product) {
        return (
            <Container className="my-5">
                <Text variant="h1">Producto no encontrado</Text>
                <Button className="btn" onClick={() => navigate("/products")}>Volver</Button>
            </Container>
        );
    }

    const stock = product.stock ?? 0;

    const handleAgregar = async () => {
        const usuario = JSON.parse(localStorage.getItem("usuario") || "null");
        const usuarioId = usuario?.id;

        if (!usuarioId) {
            alert("Debes iniciar sesión para agregar productos al carrito");
            return;
        }

        try {
            await agregarItemACarrito(usuarioId, {
                productoId: product.id,
                cantidad: 1,
            });
            alert("Producto agregado al carrito con exito");
        } catch (e) {
            alert(e.message || "No se pudo agregar el producto al carrito");
        }
    };

    return (
        <Container className={"my-5"}>
            <div className="caja">
                <Image src={product.image} alt={product.name} className="detalles-img" />
                <div>
                    <Text variant="h2">{product.name}</Text>
                    <Text>{product.description}</Text>
                    <Text variant="h4" className="detalles-precio">${product.price}</Text>
                    <Button className="button-detail" onClick={() => navigate("/products")}>Volver</Button>
                    <Text className={stock > 0 ? "stock" : "agotado"}>{stock > 0 ? "En Stock: " + stock : "Agotado"}</Text>
                    <Button className="button-add" disabled={stock == 0} onClick={handleAgregar}>Agregar al carrito</Button>
                </div>
            </div>
        </Container>
    );
}

export default ProductDetails;