import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '@components/InputField'; // Assuming this component exists in your project
import './user-login.css';
const UserLogin = ({ show, handleClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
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
        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            console.log('Logging in with:', { email, password });
            // Handle login logic here, such as redirecting after successful login
        }
        setIsSubmitting(false);
    };
    const cancelHandle = () => {
        navigate('/');
        handleClose(); // Close the modal after navigating
    };
    return (_jsxs(Modal, { show: show, onHide: handleClose, centered: true, backdrop: "static", keyboard: false, children: [_jsx(Modal.Header, { closeButton: true, children: _jsx(Modal.Title, { children: "Login" }) }), _jsxs(Modal.Body, { children: [_jsxs(Form, { onSubmit: handleSubmit, children: [_jsx(InputField, { label: "Email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), error: errors.email, placeholder: "Enter your email" }), _jsx(InputField, { label: "Password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), error: errors.password, placeholder: "Enter your password" }), _jsxs("div", { className: "d-flex justify-content-between", children: [_jsx(Button, { variant: "success", type: "submit", onClick: handleSubmit, disabled: isSubmitting, children: isSubmitting ? 'Logging in...' : 'Log in' }), _jsx(Button, { variant: "secondary", onClick: cancelHandle, children: "Cancel" })] })] }), _jsxs("div", { className: "text-center mt-2", children: [_jsx(Link, { to: "/forgot-password float-start", className: "text-decoration-none", children: "Forgot Password?" }), _jsx(Link, { to: "/register", className: "text-decoration-none", children: "Sign Up" })] })] })] }));
};
export default UserLogin;
