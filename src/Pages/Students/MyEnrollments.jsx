import React from "react";
import { dummyStudentEnrolled, dummyTestimonial } from "../../assets/assets";

// Import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

function MyEnrollments() {
  return (
    <>
      {/* Student Enrollments */}
      <div className="max-w-4xl mx-auto p-6 space-y-4">
        {dummyStudentEnrolled.map((enrollment, i) => (
          <div
            key={i}
            className="flex items-center gap-4 p-4 border rounded-lg shadow bg-white"
          >
            {/* Student Image */}
            <img
              src={enrollment.student.imageUrl}
              alt={enrollment.student.name}
              className="w-12 h-12 rounded-full object-cover"
            />

            {/* Student Info */}
            <div>
              <h3 className="font-semibold text-gray-800">
                {enrollment.student.name}
              </h3>
              <p className="text-sm text-gray-600">
                Enrolled in:{" "}
                <span className="font-medium text-indigo-600">
                  {enrollment.courseTitle}
                </span>
              </p>
              <p className="text-xs text-gray-500">
                Purchased on:{" "}
                {new Date(enrollment.purchaseDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

   
    </>
  );
}

export default MyEnrollments;
