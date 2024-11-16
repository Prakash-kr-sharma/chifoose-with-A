import React from 'react';

interface CollapsibleMenuItemProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

const CollapsibleMenuItem: React.FC<CollapsibleMenuItemProps> = ({
  title,
  icon,
  children,
  isOpen,
  onToggle
}) => {
  return (
    <li>
      <div className="menu-item-header" onClick={onToggle} style={{ cursor: 'pointer' }}>
        {icon} <span>{title}</span>
      </div>
      {isOpen && <ul className="submenu">{children}</ul>}
    </li>
  );
};

export default CollapsibleMenuItem;
