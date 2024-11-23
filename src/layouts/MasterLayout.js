import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from 'react-router-dom';
import MenuLayout from '@components/menu';
import FooterComponent from '@components/footer/Footer';
const MasterLayout = () => {
    return (_jsxs("div", { children: [_jsx(MenuLayout, {}), _jsx("main", { children: _jsx(Outlet, {}) }), _jsx(FooterComponent, {})] }));
};
export default MasterLayout;
