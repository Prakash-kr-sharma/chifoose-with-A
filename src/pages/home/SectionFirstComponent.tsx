import ProductSliderTwo from "@components/productSliderTwo/ProductSliderTwo";

const SectionFirstComponent: React.FC = () => {
    const productData = [
        {
          image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
          sale: true,
          price: 20.00,
          discountedPrice: 18.00,
          title: 'Cake Builder',
          link: '#',
        },
        {
          image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
          sale: false,
          price: 25.00,
          discountedPrice: 25.00,
          title: 'Cupcake Master',
          link: '#',
        },
        {
          image: 'https://via.placeholder.com/300',
          sale: true,
          price: 15.00,
          discountedPrice: 12.00,
          title: 'Chocolate Delight',
          link: '#',
        },
        {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: true,
            price: 20.00,
            discountedPrice: 18.00,
            title: 'Cake Builder',
            link: '#',
          },
          {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: false,
            price: 25.00,
            discountedPrice: 25.00,
            title: 'Cupcake Master',
            link: '#',
          },
          {
            image: 'https://via.placeholder.com/300',
            sale: true,
            price: 15.00,
            discountedPrice: 12.00,
            title: 'Chocolate Delight',
            link: '#',
          },
          {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: true,
            price: 20.00,
            discountedPrice: 18.00,
            title: 'Cake Builder',
            link: '#',
          },
          {
            image: 'https://cakeciouswp.bolvosites.com/demo1/wp-content/uploads/sites/14/2020/08/yonko-kilasi-Huxy4lSV-m4-unsplash.jpg',
            sale: false,
            price: 25.00,
            discountedPrice: 25.00,
            title: 'Cupcake Master',
            link: '#',
          },
          {
            image: 'https://via.placeholder.com/300',
            sale: true,
            price: 15.00,
            discountedPrice: 12.00,
            title: 'Chocolate Delight',
            link: '#',
          },
        // Add more products here if needed
      ];
  return (
    <>
      <section className="mt-4 Sweet-Cupcakes">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12 col-lg-12 mb-3 text-center">
              <h4>Sweet Cupcakes</h4>

              <h2 className="ps-section__title ps-section__title--full">
                BEST SELLER
              </h2>
            </div>
         <ProductSliderTwo productData={productData}/>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionFirstComponent;
