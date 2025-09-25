import React from "react";
import Companies from "../../Components/Students/Companies";
import CourseSection from "../../Components/Students/CourseSection";
import CTA from "../../Components/Students/CTA";
import Hero from "../../Components/Students/Hero";
import Rating from "../../Components/Students/Raring";

function Home() {
  return (
    <div className="flex flex-col items-center space-y-7 text-center">
      <Hero />
      <Companies /> 
      <CourseSection />
      <Rating />
      <CTA />
    </div>
  );
}

export default Home;
