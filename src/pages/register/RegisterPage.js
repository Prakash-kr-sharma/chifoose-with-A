import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import InputField from '@components/InputField';
import Button from '@components/Button';
import { useNavigate, Link } from 'react-router-dom';
import './register.css';
const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const newErrors = {};
        if (!email)
            newErrors.email = 'Email is required.';
        if (!password)
            newErrors.password = 'Password is required.';
        if (!confirmPassword)
            newErrors.confirmPassword = 'Please confirm your password.';
        if (password !== confirmPassword)
            newErrors.confirmPassword = 'Passwords must match.';
        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            console.log('Registering with:', { email, password });
        }
        setIsSubmitting(false);
    };
    const cancelHandle = () => {
        navigate("/login");
    };
    return (_jsx("div", { className: "d-flex justify-content-center align-items-center vh-100 bg-light", children: _jsx("div", { className: "card shadow-sm", style: { width: '100%', maxWidth: '400px' }, children: _jsxs("div", { className: "card-body", children: [_jsx("h4", { className: "card-title text-center mb-4", children: "Register" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx(InputField, { label: "Email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), error: errors.email, placeholder: "Enter your email" }), _jsx(InputField, { label: "Password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), error: errors.password, placeholder: "Enter your password" }), _jsx(InputField, { label: "Confirm Password", type: "password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), error: errors.confirmPassword, placeholder: "Confirm your password" }), _jsx(Button, { name: isSubmitting ? 'Registering...' : 'Register', color: "primary", onClick: handleSubmit, type: "submit", disabled: isSubmitting }), _jsx(Button, { name: "Cancel", color: "secondary", onClick: cancelHandle, type: "button" // Use type="button" so it doesn't trigger form submit
                                , className: "float-end" })] }), _jsx("div", { className: "text-center mt-3", children: _jsx(Link, { to: "/login", className: "text-decoration-none", children: "Already have an account? Log In" }) })] }) }) }));
};
export default RegisterPage;
