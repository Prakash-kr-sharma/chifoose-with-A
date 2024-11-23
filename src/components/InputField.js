import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const InputField = ({ type = 'text', label, value, onChange, error, placeholder, }) => {
    return (_jsxs("div", { className: "mb-3", children: [_jsx("label", { htmlFor: label, className: "form-label", children: label }), _jsx("input", { type: type, className: `form-control ${error ? 'is-invalid' : ''}`, id: label, value: value, onChange: onChange, placeholder: placeholder, required: true }), error && _jsx("div", { className: "invalid-feedback", children: error })] }));
};
export default InputField;
