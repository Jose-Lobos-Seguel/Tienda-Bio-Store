import Image from "../atoms/Image";
import Button from "../atoms/Button";
import CardBody from "../molecules/CardBody";
import { useNavigate } from "react-router-dom";
import { agregarItemACarrito } from "../../services/carritoService";

function ProductCard({ product }) {
    const navigate = useNavigate();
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
            alert("Producto agregado al carrito");
        } catch (e) {
            alert(e.message || "No se pudo agregar el prducto al carrito");
        }
    };

    return (
        <div className="organism-product-card">
            <Image src={product.image} alt={product.name} className="product-card-img" />
            <div className="product-card-content">
                <CardBody titulo={product.name} descripcion={product.description} precio={product.price} />
                <Button className="button-detail" onClick={() => navigate("/products/" + product.id)}>Ver detalles</Button>
                <Button className="button-add" disabled={stock == 0} onClick={handleAgregar}>Agregar al carrito</Button>
            </div>
        </div>
    );
}

export default ProductCard;