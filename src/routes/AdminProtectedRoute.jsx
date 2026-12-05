import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import AdminPanel from "../components/AdminPanel";

const AdminProtectedRoute = () => {
    const { user } = useContext(AuthContext);

    if (!user) {
        return <Navigate to="/signin" replace />;
    }

    return user.role === "ADMIN"
        ? <AdminPanel />
        : <Navigate to="/" replace />;
};

export default AdminProtectedRoute;