import React from "react";
import { Route, Routes } from "react-router";
import Home from "./Pages/Students/Home";
import CourseList from "./Pages/Students/CoursesList";
import CourseDetails from "./Pages/Students/CourseDetails";
import Player from "./Pages/Students/Player";
import MyEnrollments from "./Pages/Students/MyEnrollments";
import Loading from "./Components/Students/Loading";
import Educator from "./Pages/Educator/Educator";
import AddCourse from "./Pages/Educator/AddCourse";
import Dashboard from "./Pages/Educator/Dashboard";
import MyCourses from "./Pages/Educator/MyCourses";
import StudentsEnroll from "./Pages/Educator/StudentsEnroll";
import NavBar from "./Components/Students/NavBar";
import { useMatch } from "react-router-dom";
import Footer from "./Components/Students/Footer";


function App() {
  //to display nav bar in some pages and not the other, we use , useMatch to check weather the pages matches or not
  const isEducator = useMatch("/educator/*");
  return (
    <div className="text-default bg-white min-h-screen">
      {!isEducator && <NavBar />}
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/CoursesList" element={<CourseList />} />
        <Route path="/CourseList/:input" element={<CourseList />} />
        <Route path="/Course/:coursedetailsid" element={<CourseDetails />} />
        <Route path="/Player" element={<Player />} />
        <Route path="/Player/:courseid" element={<Player />} />
        <Route path="/MyEnrollments" element={<MyEnrollments />} />
        <Route path="/Loading/:path" element={<Loading />} />
        <Route path="/educator" element={<Educator />}>
          <Route path="educator" element={<Dashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="mycourse" element={<MyCourses />} />
          <Route path="student-enrolled" element={<StudentsEnroll />} />
        </Route>
      </Routes> 
    <Footer/>
    </div>
  );
}

export default App;
