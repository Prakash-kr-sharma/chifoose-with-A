import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SideBySideMagnifier from "@components/image-magnifier/ImageMagnifier";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Navigation, Thumbs } from "swiper/modules";
import "./productdetails.css";

type ProductImageGalleryProps = {
  images: string[]; // Array of image URLs for the product
};

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (thumbsSwiper) {
      setInitialized(true);
    }
  }, [thumbsSwiper]);

  return (
    <div className="product-image-gallery">
      <div className="main-image">
        <div className="image-container ">
          <Swiper
            spaceBetween={10}
            navigation
            thumbs={{ swiper: initialized ? thumbsSwiper : null }} // Ensure thumbsSwiper is initialized before passing
            modules={[Navigation, Thumbs]}
            className="main-swiper border"
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <SideBySideMagnifier imageSrc={image} zoomScale={4} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Thumbnail Swiper */}
      <div className="thumbnail-slider">
        <Swiper
          onSwiper={setThumbsSwiper} // Set thumbsSwiper when it's initialized
          spaceBetween={10} // Space between thumbnails
          slidesPerView={5} // Limit to 5 thumbnails visible at once
          freeMode
          navigation
          watchSlidesProgress = {true}
          modules={[Thumbs, Navigation]} // Include Navigation module for prev/next
          className="thumbs-swiper"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="thumbnail"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductImageGallery;
