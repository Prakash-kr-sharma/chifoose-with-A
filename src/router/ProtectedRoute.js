import { jsx as _jsx } from "react/jsx-runtime";
import { Navigate, Outlet } from 'react-router-dom';
const isAuthenticated = true;
const ProtectedRoute = () => {
    if (!isAuthenticated) {
        return _jsx(Navigate, { to: "/login" });
    }
    return _jsx(Outlet, {});
};
export default ProtectedRoute;
