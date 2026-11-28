import { useState, useEffect } from "react";
import ProductCard from "../components/organisms/ProductCard";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import Row from "../components/atoms/Row";
import Text from "../components/atoms/Text";
import { listarProductos } from "../services/productoService";
import { agregarItemACarrito } from "../services/carritoService";

function Products() {
    const [products, setProducts] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("todas");
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");

    const usuario = JSON.parse(localStorage.getItem("usuario") || "null");
    const usuarioId = usuario?.id;

    useEffect(() => {
        listarProductos()
            .then((lista) => {
                const activos = [];
                for (const p of lista || []) {
                    if (p.activo != false) {
                        activos.push(p);
                    }
                }
                setProducts(activos);
            })
            .catch((e) => {
                setMensaje(e.message || "Error al cargar los productos");
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    const categorias = ["todas"];
    for (const product of products) {
        if (product.category && !categorias.includes(product.category)) {
            categorias.push(product.category);
        }
    }

    const productosFiltrados = products.filter(
        (product) =>
            product.name.toLowerCase().includes(busqueda.toLowerCase()) &&
            (categoria == "todas" || product.category == categoria)
    );

    return (
        <Container className={"my-5"}>
            <div className="product-titulo">
                <Text variant="h2">Productos</Text>
                <input
                    type="text"
                    placeholder="Buscar producto..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="buscador"
                />
            </div>

            <div className="categoria-botones">
                {categorias.map((c) => (
                    <Button
                        key={c}
                        className={c === categoria ? "TabButton-on" : "TabButton-off"}
                        onClick={() => setCategoria(c)}
                    >
                        {c}
                    </Button>
                ))}
            </div>

            {mensaje && <Text>{mensaje}</Text>}

            {cargando ? (
                <Text>Cargando productos...</Text>
            ) : (
                <Row>
                    {productosFiltrados.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAgregar={handleAgregarCarrito}
                        />
                    ))}
                </Row>
            )}
        </Container>
    );
}

export default Products;