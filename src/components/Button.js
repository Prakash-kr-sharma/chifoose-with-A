import { jsx as _jsx } from "react/jsx-runtime";
const Button = ({ color = 'primary', name, onClick, type = 'button', className = '', disabled = false, }) => {
    const buttonClass = `btn btn-${color} ${className} ${disabled ? 'disabled' : ''}`;
    return (_jsx("button", { type: type, className: buttonClass, onClick: onClick, disabled: disabled, children: name }));
};
export default Button;
