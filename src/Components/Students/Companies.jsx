import React from "react";
import { assets } from "../../assets/assets";

function Companies () {
  return (
    <div className="pt-16">
      <p className="text-gray-500 text-base">Trusted by learners from </p>
        <div className="flex flex-row md:gap-16 gap-6 items-center justify-center  flex-wrap">
        <img src={assets.microsoft_logo} alt="" className="w-20  md:w-28 mt-6" />
        <img src={assets.walmart_logo} alt="" className="w-20  md:w-28 mt-6" />
        <img src={assets.accenture_logo} alt="" className="w-20  md:w-28 mt-6" />
        <img src={assets.paypal_logo} alt="" className="w-20  md:w-28 mt-6" />
        <img src={assets.adobe_logo} alt="" className="w-20  md:w-28 mt-6" />
         
        </div>
    </div>
  );
}

export default Companies;
