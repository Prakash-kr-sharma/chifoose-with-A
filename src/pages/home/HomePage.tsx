import React from 'react';

import MainSlider from '@components/main-slider';
import mainbanner from '@assets/images/banner/main-banner.jpg';
import CakeComponent from './CakeComponent';
import OfferHomeComponent from './HomeOfferComponent';
import BestSellerComponent from '@components/bestseller/BestSeller';
import SectionFirstComponent from './SectionFirstComponent';
import TabbedComponent from './TabbedComponent';

const imageData = [
  {
    image: mainbanner,
    heading: 'A little bliss in every bite',
    text: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt similique numquam nihil assumenda accusantium ab adipisci voluptatum est reiciendis. Cupiditate.',
    buttonLink: '#order1'
  },
  {
    image: mainbanner,
    heading: 'Freshly prepared with love',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vehicula urna libero.',
    buttonLink: '#order2'
  },
  {
    image: mainbanner,
    heading: 'Taste the joy of good food',
    text: 'Curabitur vel libero sit amet enim sollicitudin consequat ut non risus.',
    buttonLink: '#order3'
  }
];

const HomePage: React.FC = () => {
  // const data = Array.from({ length: 100 }, (_, index) => ({
  //   id: index + 1,
  //   name: `Item ${index + 1}`,
  //   price: `$${(index + 1) * 10}`,
  // }));

  // const columns = ['id', 'name', 'price'];

  return (
    <>
    <MainSlider imageData={imageData}/>
    <SectionFirstComponent />
    <BestSellerComponent />
    <OfferHomeComponent />
    <CakeComponent />
    <TabbedComponent />
    <div className="mt-5" style={{ marginLeft: '1%', marginRight: '1%' }}>
      {/* <h1>Responsive Table with Pagination</h1>
      <Table data={data} columns={columns} itemsPerPage={10} /> */}
    </div>
    </>
  );
};

export default HomePage;