import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import InputField from '@components/InputField';
import Button from '@components/Button';
import { useNavigate, Link } from 'react-router-dom';
import './forgot-password.css';
const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        if (!email) {
            setError('Email is required.');
            setIsSubmitting(false);
            return;
        }
        // Simulate sending reset link
        console.log('Sending password reset link to:', email);
        setIsSubmitting(false);
        navigate("/login");
    };
    const cancelHandle = () => {
        navigate("/login");
    };
    return (_jsx("div", { className: "d-flex justify-content-center align-items-center vh-100 bg-light", children: _jsx("div", { className: "card shadow-sm", style: { width: '100%', maxWidth: '400px' }, children: _jsxs("div", { className: "card-body", children: [_jsx("h4", { className: "card-title text-center mb-4", children: "Forgot Password" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx(InputField, { label: "Email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), error: error, placeholder: "Enter your email" }), _jsx(Button, { name: isSubmitting ? 'Sending Reset Link...' : 'Send Reset Link', color: "primary", onClick: handleSubmit, type: "submit", disabled: isSubmitting }), _jsx(Button, { name: "Cancel", color: "secondary", onClick: cancelHandle, type: "button" // Use type="button" so it doesn't trigger form submit
                                , className: "float-end" })] }), _jsx("div", { className: "text-center mt-3", children: _jsx(Link, { to: "/login", className: "text-decoration-none", children: "Back to Login" }) })] }) }) }));
};
export default ForgotPasswordPage;
