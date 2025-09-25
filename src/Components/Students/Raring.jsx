import React from "react";
import { dummyTestimonial } from "../../assets/assets";

// Import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

function Rating() {
  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        What Students Say
      </h2>
      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={30}
        slidesPerView={3}
        navigation = {false}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        breakpoints={{
          320: { slidesPerView: 1 }, // Mobile
          640: { slidesPerView: 2 }, // Tablet
          1024: { slidesPerView: 3 }, // Desktop
        }}
      >
        {dummyTestimonial.map((testimonial, j) => (
          <SwiperSlide key={j}>
            <div className="p-6 bg-white border rounded-lg shadow flex flex-col items-center text-center">
              {/* Profile Image */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover mb-3"
              />

              {/* Name & Role */}
              <h3 className="font-semibold text-gray-800">
                {testimonial.name}
              </h3>
              <p className="text-xs text-gray-500 mb-2">{testimonial.role}</p>

              {/* Rating */}
              <div className="flex gap-1 justify-center mb-3">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <span key={idx} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>

              {/* Feedback */}
              <p className="text-sm text-gray-600 italic">
                "{testimonial.feedback}"
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Rating;
