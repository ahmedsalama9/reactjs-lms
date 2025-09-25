import React from "react";
import { Outlet } from "react-router-dom";
import EducatorNavBar from "../../Components/Educator/EducatorNavBar";
function Educaor() {
  return (
    <div>
      <div>
        <EducatorNavBar />
      </div>

      <div className="font-bold flex flex-col gap-6 items-center justify-center">
        <p> All the Page Data Will be add in backend </p>
        <p>See You SOON</p>
      </div>
    </div>
  );
}

export default Educaor;
