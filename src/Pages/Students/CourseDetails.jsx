import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { dummyCourses, dummyEducatorData } from "../../assets/assets";
import Rating from "../../Components/Students/Raring";

function CourseDetails() {
  const { coursedetailsid } = useParams();
  const [course, setCourse] = useState(null);
  const [accordition, setAccordition] = useState(null);

  const toggleCourse = (index) => {
    setAccordition(accordition === index ? null : index);
  };

  useEffect(() => {
    const foundedCourses = dummyCourses.find(
      (course) => course._id === coursedetailsid
    );
    setCourse(foundedCourses);
  }, [coursedetailsid]);

  if (!course) {
    return (
      <p className="text-center text-red-500 font-semibold mt-10">
        Course is not Found, Will be added Soon
      </p>
    );
  }

  // Handle Buy Course
  const handleBuyCourse = () => {
    alert(`You are buying the course: ${course.courseTitle} for $${(
      course.coursePrice - course.discount
    ).toFixed(2)}`);
    // Here you can integrate Stripe, PayPal, or your backend API
  };

  return ( 
    <div className="bg-gradient-to-b from-cyan-100/70">
    <div className="max-w-6xl mx-auto p-6">
      {/* Course Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white rounded-2xl shadow-lg overflow-hidden ">
        {/* Thumbnail */}
        <div className="col-span-1">
          <img
            src={course.courseThumbnail}
            alt={course.courseTitle}
            className="w-full h-64 object-cover"
          />
          <h3 className="text-gray-700 text-sm font-medium p-3">
            Created by:{" "}
            <span className="text-indigo-600 font-semibold cursor-pointer">
              {dummyEducatorData.name}
            </span>
          </h3>
        </div>

        {/* Course Info */}
        <div className="col-span-2 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              {course.courseTitle}
              <span
                className={`px-3 py-1 text-sm rounded-full ${
                  course.isPublished
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {course.isPublished ? "Published" : "Draft"}
              </span>
            </h2>
            <p>{course.courseDescription}</p>
            {/* Price */}
            <p className="mt-3 text-lg font-semibold text-indigo-600">
              ${(course.coursePrice - course.discount).toFixed(2)}
              <span className="text-sm line-through text-gray-500 ml-2">
                ${course.coursePrice.toFixed(2)}
              </span>
            </p>

            {/* Buy Button */}
            <button
              onClick={handleBuyCourse}
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl shadow-md font-semibold transition"
            >
              Buy Now
            </button>
          </div>

          {/* Dates */}
          <div className="mt-4 text-sm text-gray-500">
            <p>Created at: {new Date(course.createdAt).toLocaleDateString()}</p>
            <p>Updated at: {new Date(course.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Course Content
        </h3>
        <div className="space-y-6">
          {course.courseContent.map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-xl shadow p-4 border border-gray-200"
            >
              {/* Accordion header */}
              <button
                onClick={() => toggleCourse(idx)}
                className="flex justify-between items-center w-full text-left"
              >
                <h4 className="font-semibold text-gray-700 text-lg">
                  {item.chapterId}: {item.chapterTitle}
                </h4>
                <span className="text-xl">
                  {accordition === idx ? "-" : "+"}
                </span>
              </button>

              {/* Accordion body */}
              {accordition === idx && (
                <div className="mt-3 space-y-3">
                  {item.chapterContent?.map((chapter, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm"
                    >
                      <p className="font-medium text-gray-800">
                        Lecture: {chapter.lectureTitle}
                      </p>
                      <p className="text-sm text-gray-600">
                        Duration: {chapter.lectureDuration}
                      </p>
                      <p
                        className={`text-sm font-medium ${
                          chapter.isPreviewFree
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {chapter.isPreviewFree
                          ? "Free Preview"
                          : "Paid Content"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Rating />
    </div>
    </div>
  );
}

export default CourseDetails;
