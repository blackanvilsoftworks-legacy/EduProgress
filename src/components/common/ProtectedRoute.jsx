import { useAuth } from '../../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user, role } = useAuth();

    if (!user) return <Navigate to="/login" />;
    if (!allowedRoles.includes(role)) return <Navigate to="/not-authorized" />;

    return children;
}