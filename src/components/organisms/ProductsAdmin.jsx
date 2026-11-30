import { useState, useEffect } from "react";
import Button from "../atoms/Button";
import Text from "../atoms/Text";
import {
  listarProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  crearImagen,
} from "../../services/productoService";
import { listarFranquicias } from "../../services/franquiciaService";

function ProductosAdmin() {
  const [productos, setProductos] = useState([]);
  const [franquicias, setFranquicias] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [franquiciaId, setFranquiciaId] = useState("");
  const [stock, setStock] = useState("");
  const [error, setError] = useState("");

  const cargarProductos = () => {
    listarProductos().then((lista) => setProductos(lista));
  };

  useEffect(() => {
    cargarProductos();
    listarFranquicias().then((lista) => setFranquicias(lista));
  }, []);

  const limpiarFormulario = () => {
    setEditandoId(null);
    setName("");
    setDescription("");
    setPrice("");
    setImage("");
    setFranquiciaId("");
    setStock("");
    setError("");
  };

  const handleGuardar = async (event) => {
    event.preventDefault();

    if (name == "" || description == "" || price == "" || stock == "" || franquiciaId == "") {
      setError("Completa todos los campos");
      return;
    }
    if (editandoId == null && image == "") {
      setError("Debes ingresar el link de la imagen");
      return;
    }
    if (isNaN(price) || isNaN(stock)) {
      setError("Precio y stock deben ser números");
      return;
    }
    if (name.length < 3) {
      setError("El nombre debe tener al menos 3 caracteres");
      return;
    }
    if (description.length < 10) {
      setError("La descripción debe tener al menos 10 caracteres");
      return;
    }
    if (Number(price) <= 0 || Number(stock) < 0) {
      setError("El precio debe ser mayor a 0 y el stock no puede ser negativo");
      return;
    }

    const producto = {
      name: name,
      description: description,
      price: price,
      image: image,
      franquiciaId: franquiciaId,
      stock: stock,
    };

    try {
      if (editandoId == null) {
        await crearProducto(producto);
      } else {
        await actualizarProducto(editandoId, producto);
        if (image != "") {
          await crearImagen(editandoId, image, name);
        }
      }
      cargarProductos();
      limpiarFormulario();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEditar = (producto) => {
    setEditandoId(producto.id);
    setName(producto.name);
    setDescription(producto.description);
    setPrice(producto.price);
    setImage("");
    setFranquiciaId(producto.franquiciaId);
    setStock(producto.stock);
    setError("");
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Eliminar este producto?")) {
      try {
        await eliminarProducto(id);
        cargarProductos();
      } catch (e) {
        setError(e.message);
      }
    }
  };

  return (
    <div>
      <Text variant="h2">Administración de Productos</Text>

      <form onSubmit={handleGuardar} className="login-form">
        <Text variant="h3">{editandoId == null ? "Nuevo producto" : "Editar producto"}</Text>

        <input type="text" placeholder="Nombre" value={name}
          onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="Descripción (mínimo 10 caracteres)" value={description}
          onChange={(e) => setDescription(e.target.value)} />
        <input type="text" placeholder="Precio" value={price}
          onChange={(e) => setPrice(e.target.value)} />
        <input type="text" placeholder="Link de la imagen" value={image}
          onChange={(e) => setImage(e.target.value)} />

        <select value={franquiciaId} onChange={(e) => setFranquiciaId(e.target.value)}>
          <option value="">Selecciona una franquicia</option>
          {franquicias.map((f) => (
            <option key={f.id} value={f.id}>{f.nombreFranquicia}</option>
          ))}
        </select>

        <input type="text" placeholder="Stock" value={stock}
          onChange={(e) => setStock(e.target.value)} />

        {error && <Text className="login-error">{error}</Text>}

        <Button type="submit" className="btn">
          {editandoId == null ? "Crear" : "Guardar cambios"}
        </Button>
        {editandoId != null && (
          <Button type="button" className="btn" onClick={limpiarFormulario}>
            Cancelar
          </Button>
        )}
      </form>

      <table className="carrito-tabla">
        <thead>
          <tr>
            <Text variant="th">Producto</Text>
            <Text variant="th">Franquicia</Text>
            <Text variant="th">Precio</Text>
            <Text variant="th">Stock</Text>
            <Text variant="th">Acciones</Text>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <Text variant="td">{producto.name}</Text>
              <Text variant="td">{producto.category}</Text>
              <Text variant="td">${producto.price}</Text>
              <Text variant="td">{producto.stock}</Text>
              <Text variant="td">
                <Button className="btn" onClick={() => handleEditar(producto)}>Editar</Button>
                <Button className="btn" onClick={() => handleEliminar(producto.id)}>Eliminar</Button>
              </Text>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductosAdmin;