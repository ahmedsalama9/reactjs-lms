import React from "react";
import { assets } from "../../assets/assets";
import SearchBar from "./SearchBar";

function Hero() {
  return (
    <div className="flex flex-col items-center w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center bg-gradient-to-b from-cyan-100/70">
      <h1 className="md:text-[45px] text-[35px] relative font-bold text-gray-800 max-w-3xl mx-auto">
        Empower your future with the courese desiged to{" "}
        <span className="text-blue-500"> fit your choice.</span>
        <img
          src={assets.sketch}
          alt="sketch"
          className="md:block hidden absolute -bottom-7 right-0"
        />
      </h1>

      <p className="md:block hidden text-gray-500 max-w-2xl mx-auto text-[16px font-medium]">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam.
      </p>

      <p className="md:hidden text-gray-500 max-w-sm mx-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <SearchBar />
    </div>
  );
}

export default Hero;
