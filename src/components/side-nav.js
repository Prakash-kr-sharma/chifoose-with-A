import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Offcanvas } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import CollapsibleMenuItem from './CollapsibleMenuItem';
const SideNavComponent = ({ show, handleClose }) => {
    const [openMenu, setOpenMenu] = useState(null);
    const handleToggleMenu = (menuId) => {
        setOpenMenu(prevState => (prevState === menuId ? null : menuId));
    };
    return (_jsxs(Offcanvas, { show: show, onHide: handleClose, placement: "end", backdrop: "static", keyboard: false, children: [_jsx(Offcanvas.Header, { closeButton: true, children: _jsx(Offcanvas.Title, { children: "Offcanvas Navigation" }) }), _jsx(Offcanvas.Body, { children: _jsxs("ul", { className: "list-unstyled", children: [_jsxs(CollapsibleMenuItem, { title: "Dashboard", icon: _jsx("i", { className: "me-2" }), isOpen: openMenu === 'dashboard', onToggle: () => handleToggleMenu('dashboard'), children: [_jsx("li", { children: _jsx(Link, { to: "/dashboard/overview", children: "Overview" }) }), _jsx("li", { children: _jsx(Link, { to: "/dashboard/statistics", children: "Statistics" }) }), _jsx("li", { children: _jsx(Link, { to: "/dashboard/settings", children: "Settings" }) })] }), _jsx("li", { children: _jsx(Link, { to: "/invoices", children: "Invoices" }) }), _jsx("li", { children: _jsx(Link, { to: "/orders", children: "Orders" }) }), _jsx("li", { children: _jsx(Link, { to: "/users", children: "Users" }) }), _jsxs(CollapsibleMenuItem, { title: "Settings", icon: _jsx("i", { className: "me-2" }), isOpen: openMenu === 'settings', onToggle: () => handleToggleMenu('settings'), children: [_jsx("li", { children: _jsx(Link, { to: "/settings/profile", children: "Profile" }) }), _jsx("li", { children: _jsx(Link, { to: "/settings/preferences", children: "Preferences" }) }), _jsx("li", { children: _jsx(Link, { to: "/settings/security", children: "Security" }) })] }), _jsx("li", { children: _jsxs(Link, { to: "/help", children: [_jsx("i", { className: "me-2" }), " Help"] }) })] }) })] }));
};
export default SideNavComponent;
