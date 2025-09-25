import React from "react";
import { assets, dummyCourses, dummyEducatorData } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

function CourseCard() {
  const navBtnCards = useNavigate();
  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y]}
      spaceBetween={25} // space between slides
      slidesPerView={5} // how many slides to show at once
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log("slide change")}
      className="px-6 md:w-[1400px] w-[340px] flex flex-row items-center overflow-x-hidden"
      breakpoints={{
        // Responsive breakpoints
        320: { slidesPerView: 1, spaceBetween: 10 }, // mobile
        640: { slidesPerView: 3, spaceBetween: 15 }, // small tablets
        1024: { slidesPerView: 3, spaceBetween: 20 }, // tablets/laptops
        1280: { slidesPerView: 5, spaceBetween: 25 }, // desktops
      }}
    >
      {dummyCourses.map((item, index) => (
        <SwiperSlide key={index}>
          <div
            onClick={() => navBtnCards("/Course/" + item._id)}
            className="w-[340px] pb-6 flex flex-col items-start shadow-lg p-3 rounded-lg cursor-pointer hover:shadow-xl transition"
          >
            <div>
              <img
                className="md:w-fit w-full object-cover md:h-38 "
                src={item.courseThumbnail}
                alt={item.courseTitle}
              />
            </div>
            <p>{dummyEducatorData.name}</p>
            <h3 className="font-semibold ">{item.courseTitle}</h3>

            <p className="mt-2 text-gray-800">
              <span className="font-bold text-green-600">
                ${(item.coursePrice - item.discount).toFixed(2)}
              </span>
              <span className="px-3 text-gray-600 text-sm">
                Saved: ${item.discount}
              </span>
            </p>

            <div className="flex flex-row mt-2">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="star" className="w-4 h-4" />
              ))}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default CourseCard;
