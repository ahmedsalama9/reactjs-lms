import React from 'react'
import { useNavigate } from 'react-router-dom'

function CTA() {
    const ctaBtn = useNavigate()
    return (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16 px-6 text-center text-white  shadow-lg w-full mx-auto my-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Start Your Learning Journey Today 🚀
        </h2>
        <p className="text-lg md:text-xl text-indigo-100 mb-8">
          Join thousands of students already learning with us. Don’t miss the
          opportunity to boost your career.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
          onClick={()=>ctaBtn('/CoursesList')}
          className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition cursor-pointer">
            Enroll Now
          </button>
          <button className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
            Learn More
          </button>
        </div>
      </div>
    )
}

export default CTA
