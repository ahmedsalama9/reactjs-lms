import React from "react";
import { assets } from "../../assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
function NavBar() {
  //i have two different background colors in differnet pages ,, to identifiy it we can identify with location
  const isCourseList = location.pathname.includes("/CourseList");

  const { openSignIn } = useClerk();
  const { user } = useUser();

  const navBtn = useNavigate()

  return (
    <div
      className={`flex items-center justify-between px-4 sm:px-10 md:px-14 border-b border-gray-400 py-4 text-white ${
        isCourseList ? "bg-white" : "bg-cyan-100/70"
      }`}
    >
      <div>
       <img 
       onClick={()=> navBtn('/')}
       src={assets.logo} alt="" className="w-28 lg:w-32 cursor-pointer" />
      </div>
      <div className="hidden md:flex items-center gap-5 text-gray-500 ">
        <div className="flex items-center gap-5 font-medium">
          {user && (
            <>
              <button>Become Educator</button>|{" "}
              <Link to="/MyEnrollments">My Enrollments</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full cursor-pointer"
          >
            Create Account
          </button>
        )}
      </div>
      {/**For Phone Screens */}
      <div className="md:hidden flex items-center pag-2 sm:ga-5 text-gray-500">
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs"> 
        {user ? (<UserButton/>) :(<button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full cursor-pointer"
          >
            Create Account
          </button>) }
          {user && (
            <>
              <NavLink to="/educator/educator">Become Educator</NavLink>|{" "}
              <Link to="/MyEnrollments">My Enrollments</Link>
            </>
          )}
        
        </div>
      </div>
    </div>
  );
}

export default NavBar;
