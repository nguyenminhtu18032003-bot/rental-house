import React, { memo } from "react";
import Slider from "react-slick";

const ImgPostSlider = ({ images }) => {
  const settings = {
    dots: false,
    infinite: images.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };
  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-lg)]">
      <Slider {...settings}>
        {images?.length > 0 &&
          images?.map((items, index) => {
            return (
              <div
                key={index}
                className="bg-[#0f1923] flex justify-center h-[420px] md:h-[480px]"
              >
                <img
                  className="h-full w-full object-cover md:object-contain m-auto"
                  alt="slider"
                  src={items}
                ></img>
              </div>
            );
          })}
      </Slider>
    </div>
  );
};

export default memo(ImgPostSlider);
