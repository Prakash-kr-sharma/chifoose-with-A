import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const SelectField = ({ label, options, value, onChange, error, placeholder, className = '', }) => {
    return (_jsxs("div", { className: `mb-3 ${className}`, children: [_jsx("label", { htmlFor: label, className: "form-label", children: label }), _jsxs("select", { id: label, className: `form-select ${error ? 'is-invalid' : ''}`, value: value, onChange: onChange, required: true, children: [placeholder && _jsx("option", { value: "", children: placeholder }), options.map((option) => (_jsx("option", { value: option.value, children: option.label }, option.value)))] }), error && _jsx("div", { className: "invalid-feedback", children: error })] }));
};
export default SelectField;
