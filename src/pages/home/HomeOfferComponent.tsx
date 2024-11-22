import react from "react";
import offer1 from '@assets/images/offer/banner-1.jpg';
import offer2 from '@assets/images/offer/banner-2 (1).jpg';
import offer3 from '@assets/images/offer/banner-3.jpg';
import offer4 from '@assets/images/offer/banner-4.jpg';

const OfferHomeComponent: React.FC = () => {
  return (
    <>
      <section className="third-sec section">
        <div className="container-fluid">
          <div className="row  align-items-center ">
            <div className="col-lg-12 col-md-12 text-center">
              <h4>Making People Happy</h4>
              <h2 className="ps-section__title ps-section__title--full">
                OFFER THIS WEEK
              </h2>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="ps-offer__overlay">
                <div className="mid-img mt-3">
                  <img src={offer1} alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="row">
                <div className="col-lg-6 col-md-6  col-6">
                  <div className="ps-offer__overlay">
                    <div className="mid-imgg mt-3">
                    <img src={offer2} alt="" />
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6  col-6">
                  <div className="ps-offer__overlay">
                    <div className="mid-imgg mt-3">
                    <img src={offer3} alt="" />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12 col-md-12">
                  <div className="ps-offer__overlay">
                    <div className="mid-imggs mt-4">
                    <img src={offer4} alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OfferHomeComponent;
