import MainSlider from '@components/main-slider';
import Table from '@components/Table';
import React from 'react';

const HomePage: React.FC = () => {
  const data = Array.from({ length: 100 }, (_, index) => ({
    id: index + 1,
    name: `Item ${index + 1}`,
    price: `$${(index + 1) * 10}`,
  }));

  // Column names
  const columns = ['id', 'name', 'price'];

  return (
    <>
    <MainSlider />
    <div className="mt-5" style={{ marginLeft: '1%', marginRight: '1%' }}>
      <h1>Responsive Table with Pagination</h1>
      <Table data={data} columns={columns} itemsPerPage={10} />
    </div>
    </>
  );
};

export default HomePage;