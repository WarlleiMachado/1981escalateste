import { Navigate, Outlet } from 'react-router-dom';
import { useApp, User } from '@/contexts/AppContext';

interface ProtectedRouteProps {
    allowedRoles?: User['role'][];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
    const { user } = useApp();

    if (!user) {
        // Not logged in -> Redirect to Leaders/Login area
        return <Navigate to="/lideres" replace />;
    }

    // Super User Dev access everything
    if (user.role === 'dev') {
        return <Outlet />;
    }

    // Check specific roles
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Logged in but not authorized -> Redirect Home
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
