// components/admin/AdminDashboard.jsx
import { useAuth } from '../../contexts/AuthContext';

export default function AdminDashboard() {
    const { adminData } = useAuth();

    if (!adminData) return <div>No tienes permisos de administrador</div>;

    return (
        <div>
            <h1>Panel de Administración</h1>
            <p>Bienvenido, {adminData.full_name}</p>
            {/* Resto del componente */}
        </div>
    );
}