import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Text from "../components/atoms/Text";
import { obtenerCarritoPorUsuario, listarItemsPorCarritoId } from "../services/carritoService";
import { listarProductos } from "../services/productoService";
import { listarRegiones, listarComunas } from "../services/ubicacionService";
import { crearDireccion } from "../services/direccionService";
import { comprar } from "../services/ventaService";

function Pago() {
    const navigate = useNavigate();
    const sesion = JSON.parse(localStorage.getItem("usuario") || "null");
    const usuarioId = sesion?.id;

    const [nombre, setNombre] = useState(sesion?.nombre || "");
    const [correo, setCorreo] = useState(sesion?.email || "");
    const [calle, setCalle] = useState("");
    const [numero, setNumero] = useState("");
    const [regiones, setRegiones] = useState([]);
    const [comunas, setComunas] = useState([]);
    const [regionId, setRegionId] = useState("");
    const [comunaId, setComunaId] = useState("");
    const [tarjeta, setTarjeta] = useState("");
    const [error, setError] = useState("");
    const [items, setItems] = useState([]);
    const [productosBD, setProductosBD] = useState([]);

    useEffect(() => {
        if (!usuarioId) return;

        obtenerCarritoPorUsuario(usuarioId)
            .then((carrito) => listarItemsPorCarritoId(carrito.id))
            .then((listaItems) => setItems(listaItems || []))
            .catch((e) => setError(e.message || "Error al cargar el carrito"));

        listarProductos().then((lista) => setProductosBD(lista || []));
        listarRegiones().then((lista) => setRegiones(lista || []));
        listarComunas().then((lista) => setComunas(lista || []));
    }, [usuarioId]);

    // Productos del carrito y total
    const productos = [];
    let total = 0;
    for (const item of items) {
        const prod = productosBD.find((p) => p.id == item.productoId);
        if (prod) {
            productos.push({ name: prod.name, price: prod.price, cantidad: item.cantidad });
            total = total + prod.price * item.cantidad;
        }
    }

    // Solo las comunas de la región elegida
    const comunasDeLaRegion = [];
    for (const c of comunas) {
        if (c.regionId == regionId) {
            comunasDeLaRegion.push(c);
        }
    }

    const handlePagar = async (event) => {
        event.preventDefault();

        if (nombre == "" || correo == "" || calle == "" || numero == "" || comunaId == "") {
            setError("Los campos no pueden quedar en blanco");
            return;
        }
        if (tarjeta.length != 16) {
            setError("La tarjeta debe tener 16 números");
            return;
        }

        // Pago simulado esta tarjeta siempre sera rechazada
        if (tarjeta == "0000000000000000") {
            navigate("/pago-error/pago-rechazado");
            return;
        }

        try {
            setError("");
            const direccion = await crearDireccion({
                calle: calle,
                numero: numero,
                comunaId: comunaId,
                usuarioId: usuarioId,
            });
            const venta = await comprar(usuarioId, direccion.id);
            navigate("/pago-correcto/" + venta.id);
        } catch (e) {
            setError(e.message || "No se pudo realizar el pago");
        }
    };

    if (!usuarioId) {
        return (
            <Container className="my-5">
                <Text variant="h2">Inicia sesión para pagar</Text>
            </Container>
        );
    }

    if (productos.length == 0) {
        return (
            <Container className="my-5">
                <Text variant="h2">Tu carrito se encuentra vacío</Text>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <div className="caja caja-pago">
                <Text variant="h2">Pago</Text>

                <table className="carrito-tabla">
                    <thead>
                        <tr>
                            <Text variant="th">Producto</Text>
                            <Text variant="th">Cantidad</Text>
                            <Text variant="th">Precio</Text>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((producto, index) => (
                            <tr key={index}>
                                <Text variant="td">{producto.name}</Text>
                                <Text variant="td">{producto.cantidad}</Text>
                                <Text variant="td">${producto.price * producto.cantidad}</Text>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <Text className="carrito-total">Total: ${total}</Text>

                <form onSubmit={handlePagar} className="form-pago">
                    <input type="text" placeholder="Nombre" value={nombre}
                        onChange={(e) => setNombre(e.target.value)} />
                    <input type="text" placeholder="Correo" value={correo}
                        onChange={(e) => setCorreo(e.target.value)} />
                    <input type="text" placeholder="Calle" value={calle}
                        onChange={(e) => setCalle(e.target.value)} />
                    <input type="text" placeholder="Número" value={numero}
                        onChange={(e) => setNumero(e.target.value)} />

                    <select className="form-pago select" value={regionId}
                        onChange={(e) => { setRegionId(e.target.value); setComunaId(""); }}>
                        <option value="">Selecciona una región</option>
                        {regiones.map((r) => (
                            <option key={r.id} value={r.id}>{r.nombreRegion}</option>
                        ))}
                    </select>

                    <select className="form-pago select" value={comunaId}
                        onChange={(e) => setComunaId(e.target.value)}>
                        <option value="">Selecciona una comuna</option>
                        {comunasDeLaRegion.map((c) => (
                            <option key={c.id} value={c.id}>{c.nombreComuna}</option>
                        ))}
                    </select>

                    <input type="text" placeholder="Tarjeta (16 números)" value={tarjeta}
                        onChange={(e) => setTarjeta(e.target.value)} />

                    {error && <Text className="login-error">{error}</Text>}

                    <button type="submit" className="btn">Pagar ${total}</button>
                </form>
            </div>
        </Container>
    );
}

export default Pago;