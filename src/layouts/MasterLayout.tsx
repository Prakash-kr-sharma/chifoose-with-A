import React from 'react';
import { Outlet } from 'react-router-dom';
import MenuLayout from '@components/menu';
import FooterComponent from '@components/footer/Footer';

const MasterLayout: React.FC = () => {

  return (
    <div>
   <MenuLayout />
      <main>
        <Outlet />
      </main>
      <FooterComponent />
    </div>
  );
};

export default MasterLayout;
