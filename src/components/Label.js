import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const Label = ({ text, htmlFor, className = '', required = false, color = 'text-dark', }) => {
    return (_jsxs("label", { htmlFor: htmlFor, className: `form-label ${color} ${className}`, children: [text, " ", required && _jsx("span", { className: "text-danger", children: "*" })] }));
};
export default Label;
