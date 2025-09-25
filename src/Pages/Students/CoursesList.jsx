import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { assets, dummyCourses, dummyEducatorData } from "../../assets/assets";
import SearchBar from "../../Components/Students/SearchBar";

function CoursesList() {
  const navigate = useNavigate();
  const [searchFilter, setSearchFilter] = useState([]);
  const { input } = useParams();

  useEffect(() => {
    if (dummyCourses && dummyCourses.length > 0) {
      input
        ? setSearchFilter(
            dummyCourses.filter((item) =>
              item.courseTitle.toLowerCase().includes(input.toLowerCase())
            )
          )
        : setSearchFilter(dummyCourses); // return all if no keyword
    }
  }, [input]);

  return (
    <>
      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mt-6">
        <h3 className="text-xl font-bold mb-3">Course List</h3>
        <SearchBar />
      </div>

      {/* Courses + Search Results */}
      <div className="max-w-6xl mx-auto mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {/* Show active search term */}
        <div className="col-span-full">
          {input && (
            <div className="flex items-center gap-2 mb-4">
              <p className="text-gray-700 font-medium">{input}</p>
              <img
                src={assets.cross_icon}
                alt="clear search"
                onClick={() => navigate("/CoursesList")}
                className="w-4 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* If results exist → show courses */}
        {searchFilter.length > 0 ? (
          searchFilter.map((item, index) => (
            <Link
              key={index}
              to={"/Course/" + item._id}
              onClick={() => scrollTo(0, 0)}
            >
              <div className="w-full pb-6 flex flex-col items-start shadow-md p-4 rounded-xl cursor-pointer hover:shadow-xl transition bg-white">
                <div className="w-full">
                  <img
                    className="w-full h-40 object-cover rounded-md"
                    src={item.courseThumbnail}
                    alt={item.courseTitle}
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  {dummyEducatorData.name}
                </p>
                <h3 className="font-semibold text-lg">{item.courseTitle}</h3>
                <p className="mt-2 text-gray-800">
                  <span className="font-bold text-green-600">
                    ${(item.coursePrice - item.discount).toFixed(2)}
                  </span>
                  <span className="px-2 text-gray-600 text-sm">
                    Saved: ${item.discount}
                  </span>
                </p>
                <div className="flex flex-row mt-2">
                  {[...Array(5)].map((_, i) => (
                    <img
                      key={i}
                      src={assets.star}
                      alt="star"
                      className="w-4 h-4"
                    />
                  ))}
                </div>
              </div>
            </Link>
          ))
        ) : (
          // If no results → show empty state
          <p className="col-span-full text-center text-gray-500 italic">
            🚫 No courses found {input && `for "${input}"`}
          </p>
        )}
      </div>
    </>
  );
}

export default CoursesList;
