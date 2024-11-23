import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MasterLayout from '@layouts/MasterLayout';
import ProtectedRoute from '@router/ProtectedRoute';
import { LoginPage, RegisterPage, ForgotPasswordPage, HomePage, ProductPage, ProductDetailsPage, CartPage, CheckoutPage, OrderPage, UserProfilePage, ThankyouPage, OrderCancelPage } from '@pages/index';
const AppRouter = () => {
    return (_jsx(Router, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/register", element: _jsx(RegisterPage, {}) }), _jsx(Route, { path: "/forgot-password", element: _jsx(ForgotPasswordPage, {}) }), _jsxs(Route, { element: _jsx(MasterLayout, {}), children: [_jsx(Route, { path: '/', element: _jsx(HomePage, {}) }), _jsx(Route, { path: '/products', element: _jsx(ProductPage, {}) }), _jsx(Route, { path: '/product-detail', element: _jsx(ProductDetailsPage, {}) }), _jsx(Route, { path: '/cart', element: _jsx(CartPage, {}) }), _jsxs(Route, { element: _jsx(ProtectedRoute, {}), children: [_jsx(Route, { path: "/checkout", element: _jsx(CheckoutPage, {}) }), _jsx(Route, { path: "/order", element: _jsx(OrderPage, {}) }), _jsx(Route, { path: '/user-profile', element: _jsx(UserProfilePage, {}) }), _jsx(Route, { path: '/thank-you', element: _jsx(ThankyouPage, {}) }), _jsx(Route, { path: '/order-cancel', element: _jsx(OrderCancelPage, {}) })] })] })] }) }));
};
export default AppRouter;
