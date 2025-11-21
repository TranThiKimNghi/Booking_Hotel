import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper";

import bannerImg from "@/assets/images/banner.jpg";
import hotel1Img from "@/assets/images/hotel1.jpg";
import hotel2Img from "@/assets/images/hotel2.jpg";

const banners = [
  { id: 1, image: bannerImg, text: "Khám phá các ưu đãi khách sạn tuyệt vời" },
  { id: 2, image: hotel1Img, text: "Căn hộ tiện nghi cho kỳ nghỉ của bạn" },
  { id: 3, image: hotel2Img, text: "Trải nghiệm những điểm đến hấp dẫn" },
];

const BannerCarousel = ({ children }) => {
  return (
    <div className="relative w-full h-[60vh]">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="h-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative w-full h-full">
              {/* Ảnh banner */}
              <img
                src={banner.image}
                alt={banner.text}
                className="w-full h-full object-cover"
              />
              {/* Overlay tối */}
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              {/* Text banner */}
              <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                <h2 className="text-white text-2xl md:text-4xl font-bold drop-shadow-lg">
                  {banner.text}
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* SearchBox nổi trên banner */}
      <div className="absolute bottom-[-3rem] left-1/2 transform -translate-x-1/2 w-11/12 max-w-3xl">
        {children}
      </div>
    </div>
  );
};

export default BannerCarousel;
