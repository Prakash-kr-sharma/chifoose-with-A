import React from 'react';
import { Outlet } from 'react-router-dom';
import MenuLayout from '@components/menu';
import FooterComponent from '@components/footer/Footer';
import PartnerSlider from '@components/partner-slider/PartnerSlider';

const MasterLayout: React.FC = () => {

  return (
    <div>
   <MenuLayout />
      <main>
        <Outlet />
      </main>
      <PartnerSlider />
      <FooterComponent />
    </div>
  );
};

export default MasterLayout;
