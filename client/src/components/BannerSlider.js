import React, { useState, useEffect, memo } from "react";
import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import banner4 from "../assets/banner4.png";
import banner5 from "../assets/banner5.png";
import { Link } from "react-router-dom";
import { path } from "../ultils/constant";

const BannerSlider = () => {
  const images = [banner1, banner2, banner3, banner4, banner5]; // Các ảnh của bạn
  const [currentIndex, setCurrentIndex] = useState(0); // Theo dõi ảnh hiện tại

  // Tự động chuyển ảnh mỗi 5 giây
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 6000);

    return () => {
      clearInterval(interval); // Dọn dẹp khi component bị unmount
    };
  }, [images.length]);

  // Hàm điều khiển chuyển ảnh khi click nút
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative w-full min-h-[74vh] overflow-hidden">
      <div
        className="flex transition-transform duration-1000"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="min-w-full min-h-[74vh] bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="flex flex-col justify-center items-center h-full min-h-[74vh] text-white px-6 text-center bg-[linear-gradient(135deg,rgba(10,102,64,0.85)_0%,rgba(15,25,35,0.7)_100%)]">
              <p className="uppercase tracking-[0.4em] text-[var(--color-accent)] text-xs md:text-sm mb-5 font-semibold">
                Nền tảng cho thuê #1 Việt Nam
              </p>
              <h1 className="text-[clamp(2.5rem,6vw,5rem)] mb-2 text-white max-w-5xl">
                CHÀO MỪNG BẠN ĐÃ ĐẾN
              </h1>
              <h1 className="text-[clamp(2.5rem,6vw,5rem)] mb-5 text-white max-w-5xl">
                Rental House
              </h1>
              <p className="text-base md:text-lg mb-8 text-white/80">
                Phòng trọ tốt bạn muốn tìm kiếm
              </p>
              <Link
                to={path.SEARCH}
                className="btn-primary bg-[var(--color-primary-light)] border-[var(--color-primary-light)] px-10"
              >
                NGAY ĐÂY!
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Nút điều hướng */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl bg-white/10 w-12 h-12 rounded-full backdrop-blur-sm"
      >
        ‹
      </button>
      <button
        onClick={handleNext}
        className=" absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl bg-white/10 w-12 h-12 rounded-full backdrop-blur-sm"
      >
        ›
      </button>
    </div>
  );
};

export default memo(BannerSlider);
