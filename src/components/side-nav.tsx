import React, { useState } from 'react';
import { Offcanvas } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTachometerAlt, FaCog, FaQuestionCircle } from 'react-icons/fa';
import CollapsibleMenuItem from './CollapsibleMenuItem';

interface SideNavComponentProps {
  show: boolean;
  handleClose: () => void;
}

const SideNavComponent: React.FC<SideNavComponentProps> = ({ show, handleClose }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const handleToggleMenu = (menuId: string) => {
    setOpenMenu(prevState => (prevState === menuId ? null : menuId));
  };

  return (
    <Offcanvas
      show={show}
      onHide={handleClose}
      placement="end"
      backdrop="static"
      keyboard={false}
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Offcanvas Navigation</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <ul className="list-unstyled">
          <CollapsibleMenuItem
            title="Dashboard"
            icon={<FaTachometerAlt className="me-2" />}
            isOpen={openMenu === 'dashboard'}
            onToggle={() => handleToggleMenu('dashboard')}
          >
            <li><Link to="/dashboard/overview">Overview</Link></li>
            <li><Link to="/dashboard/statistics">Statistics</Link></li>
            <li><Link to="/dashboard/settings">Settings</Link></li>
          </CollapsibleMenuItem>

          <li><Link to="/invoices">Invoices</Link></li>
          <li><Link to="/orders">Orders</Link></li>
          <li><Link to="/users">Users</Link></li>

          <CollapsibleMenuItem
            title="Settings"
            icon={<FaCog className="me-2" />}
            isOpen={openMenu === 'settings'}
            onToggle={() => handleToggleMenu('settings')}
          >
            <li><Link to="/settings/profile">Profile</Link></li>
            <li><Link to="/settings/preferences">Preferences</Link></li>
            <li><Link to="/settings/security">Security</Link></li>
          </CollapsibleMenuItem>

          <li><Link to="/help"><FaQuestionCircle className="me-2" /> Help</Link></li>
        </ul>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default SideNavComponent;
