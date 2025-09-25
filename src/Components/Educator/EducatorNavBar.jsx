import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";

function EducatorNavBar() {
  return (
    <div className="bg-gradient-to-b from-cyan-100/100 h-[4vw]">
      <header className="w-full">
        <nav className="flex flex-row items-center justify-around pt-5 ">
          <div>
            <img src={assets.logo} alt="" />
          </div>
          <div className="flex flex-row gap-8 font-medium text-[17px]"  >
            <NavLink to="/add-course">Add Course</NavLink> |
            <NavLink to="/CoursesList">Course List</NavLink>
          </div>
        </nav>
      </header>
    </div>
  );
}

export default EducatorNavBar;
