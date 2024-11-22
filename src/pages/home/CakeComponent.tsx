import react from "react";

import cakeImage from "@assets/images/cake/img-cake-12.jpg";
import ProductSlider from "@components/ProductSlider/ProductSliderComponent";

const imageData = [
    {
      image: cakeImage,
      heading: 'A little bliss in every bite',
      text: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt similique numquam nihil assumenda accusantium ab adipisci voluptatum est reiciendis. Cupiditate.',
      buttonLink: '#order1'
    },
    {
      image: cakeImage,
      heading: 'Freshly prepared with love',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vehicula urna libero.',
      buttonLink: '#order2'
    },
    {
      image: cakeImage,
      heading: 'Taste the joy of good food',
      text: 'Curabitur vel libero sit amet enim sollicitudin consequat ut non risus.',
      buttonLink: '#order3'
    },
    {
        image: cakeImage,
        heading: 'A little bliss in every bite',
        text: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt similique numquam nihil assumenda accusantium ab adipisci voluptatum est reiciendis. Cupiditate.',
        buttonLink: '#order1'
      },
      {
        image: cakeImage,
        heading: 'Freshly prepared with love',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vehicula urna libero.',
        buttonLink: '#order2'
      },
      {
        image: cakeImage,
        heading: 'Taste the joy of good food',
        text: 'Curabitur vel libero sit amet enim sollicitudin consequat ut non risus.',
        buttonLink: '#order3'
      }
  ];

const CakeComponent: React.FC = () => {
  return (
    <>
      {/* <!-- sec--start --> */}

      <section className="forth-sec">
        <div className="container-fluid">
          <h2 className="ps-section__title d-block ps-section__title--fulled text-center d-block">
            HOT CAKE
          </h2>
          <div className="row align-items-center mt-3">
            <div className="col-lg-4 col-md-6">
              <div className="row align-items-center mt-3 inter">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img">
                    <img src={cakeImage} alt="" />
                  </div>
                </div>
                <div className="col-lg-8 col-md-8 mt-3">
                  <div className="forth-para">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>
                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row align-items-center mt-3 inter">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img">
                    <img src={cakeImage} alt="" />
                  </div>
                </div>
                <div className="col-lg-8 col-md-8 mt-3">
                  <div className="forth-para">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>
                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="row align-items-center mt-3">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img">
                    <img src={cakeImage} alt="" />
                  </div>
                </div>
                <div className="col-lg-8 col-md-8 ">
                  <div className="forth-para">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>
                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row mt-3 align-items-center">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img">
                    <img src={cakeImage} alt="" />
                  </div>
                </div>

                <div className="col-lg-8 col-md-8 ">
                  <div className="forth-para">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>

                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="row mt-5 align-items-center">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img">
                    <img src={cakeImage} alt="" />
                  </div>
                </div>

                <div className="col-lg-8 col-md-8 ">
                  <div className="forth-para">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>

                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row align-items-center mt-3">
                <div className="col-lg-4 col-md-4">
                  <div className="forth-img">
                    <img src={cakeImage} alt="" />
                  </div>
                </div>

                <div className="col-lg-8 col-md-8 ">
                  <div className="forth-para">
                    <a href="#" className="menu-item-name">
                      Amazin’ Glazin’
                    </a>
                    <p>
                      Lollipop dessert donut marzipan cookie bonbon sesame snaps
                      chocolate.
                    </p>
                    <div className="forth-paragra">
                      <p>
                        <del>₹25.00</del>
                        <span> ₹15.00</span>
                      </p>
                    </div>

                    <div className="button-group">
                      <a href="#" className="primary-button">
                        ORDER NOW
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- sec---end-- --> */}
      <section className="forth-sec forth-section section">
        <div className="container-fluid">
          <h2 className="ps-section__title d-block ps-section__title--fulled text-center">
            HOT CAKE
          </h2>
          <div className="row slider">
            <div>
           <ProductSlider imageData={imageData}  
             slidesPerView={[1, 2, 3]}  // 1 slide on mobile, 2 slides on tablet, 3 slides on desktop
            spaceBetween={20}
            autoplay={true}
            loop={true}
            navigation={true}
            pagination={true} // Pagination dots enabled
            effect="fade"
            breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 10 },
                538: { slidesPerView: 2, spaceBetween: 10 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
                1440: { slidesPerView: 4, spaceBetween: 40 },
            }}/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CakeComponent;
