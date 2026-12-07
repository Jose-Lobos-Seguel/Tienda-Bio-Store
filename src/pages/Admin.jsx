import { Navigate, useNavigate } from "react-router-dom";
import Container from "../components/atoms/Container";
import Button from "../components/atoms/Button";
import AdminDashboard from "../components/organisms/AdminDashboard";
import ProductosAdmin from "../components/organisms/ProductsAdmin";
import OrdenesAdmin from "../components/organisms/OrdenesAdmin";
import UsuariosAdmin from "../components/organisms/UsuariosAdmin";
import Text from "../components/atoms/Text";
import { obtenerSesion, cerrarSesion, obtenerToken } from "../services/sesionService";


function Admin() {
    const navigate = useNavigate();
    const usuario = obtenerSesion();

    if (!usuario || usuario.rolId != 2 || !obtenerToken()) {
        return <Navigate to="/login" />;
    }

    const handleSalir = () => {
        cerrarSesion();
        navigate("/login");
    };

    const dashboardTabs = [
        {id: "dashboard", label: "Panel principal",
            content:(
                <div>
                    <Text variant="h2">Resumen General</Text>
                    <Text>Bienvenido, {usuario.nombre}.</Text>
                </div>
            )
        },
        {id: "products", label: "Productos",
            content:(
                <ProductosAdmin />
            )
        },
        {id: "ordenes", label: "Ordenes",
            content:(
                <OrdenesAdmin />
            )
        },
        {id: "usuarios", label: "Usuarios",
            content:(
                <UsuariosAdmin />
            )
        }
    ]

    return(
        <Container>
            <div className="products-header">
                <Text variant="h1">Admin Dashboard</Text>
                <Button className="btn" onClick={handleSalir}>Cerrar sesión</Button>
            </div>
            <AdminDashboard tabs={dashboardTabs}/>
        </Container>
    );
}

export default Admin;