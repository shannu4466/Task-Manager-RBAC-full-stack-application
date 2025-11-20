import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, adminOnly }) => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (adminOnly && user.role !== 'admin') {
        if (location.pathname === '/') {
            return <div>You do not have permission to view this page.</div>;
        }
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;