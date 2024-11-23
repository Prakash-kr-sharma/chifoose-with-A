import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const CollapsibleMenuItem = ({ title, icon, children, isOpen, onToggle }) => {
    return (_jsxs("li", { children: [_jsxs("div", { className: "menu-item-header", onClick: onToggle, style: { cursor: 'pointer' }, children: [icon, " ", _jsx("span", { children: title })] }), isOpen && _jsx("ul", { className: "submenu", children: children })] }));
};
export default CollapsibleMenuItem;
