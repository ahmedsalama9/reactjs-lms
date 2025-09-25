import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";

function SearchBar({ data }) {
  const navBtn = useNavigate();
  const [input, setInput] = useState(data ? data : "");

  const onSearchHandler = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      navBtn("/courseList/" + input);
    }
  };

  return (
    <form
      onSubmit={onSearchHandler}
      className="max-w-xl w-full md:h-14 h-12 flex items-center bg-white border border-gray-500/20 rounded"
    >
      <img
        src={assets.search_icon}
        alt="search icon"
        className="md:w-auto w-10 px-3 "
      />
      <input
        value={input} // controlled input
        onChange={(e) => setInput(e.target.value)} //  update state
        type="text"
        placeholder="Search for Course"
        className="w-full h-full outline-none text-gray-500/80"
      />
      <button
        type="submit"
        className="bg-blue-600 rounded text-white md:px-10 px-7 md:px-3 py-2 mx-1 cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
