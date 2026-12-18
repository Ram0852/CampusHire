import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminRoute() {
    const { isLoggedIn, isAdmin } = useAuth();

    if (!isLoggedIn) {
        return <Navigate to="/" replace />;
    }

    if (!isAdmin) {
        return <Navigate to="/questions" replace />;
    }

    return <Outlet />;
}

export default AdminRoute;