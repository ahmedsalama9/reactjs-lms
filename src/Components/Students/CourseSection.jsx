import React from "react";
import { Link } from "react-router-dom";
import CourseCard from "./CourseCard";
import { dummyCourses } from "../../assets/assets";

function CourseSection() {
  return (
    <div className="px-16 md:px-40 px-8">
      <h2 className="text-3xl font-medium text-gray-800">
        Learn from the Best{" "}
      </h2>
      <p className="w-1/2 text-center mx-auto mt-2 mb-8 text-gray-800">
        {" "}
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam.
      </p>


    
        <CourseCard />


      <div className=" mt-8 ">
        <Link
          className="text-gray-500 border border-gray-500/30 px-10 py-3 rounded "
          to={"/coursesList"}
          onClick={() => scrollTo(0, 0)}
        >
          Show All Courses
        </Link>
      </div>
    </div>
  );
}

export default CourseSection;
