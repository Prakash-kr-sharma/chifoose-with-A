import React from 'react';
import { Outlet } from 'react-router-dom';
import MenuLayout from '@components/menu';

const MasterLayout: React.FC = () => {

  return (
    <div>
   <MenuLayout />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MasterLayout;
