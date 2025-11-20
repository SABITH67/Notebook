import React from 'react'
import img1 from "../assets/Screenshot 2025-10-09 134701.png";
function Month() {
  return (
    <div
        className="relative bg-black text-white px-6 md:px-16 lg:px-32 xl:px-64 py-20 bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${img1})` }}
      >
        <div className="max-w-xl">
          <h4 className="mb-3 uppercase tracking-wide text-gray-200">Product of the month</h4>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Weekly Planner Notebook</h1>
          <h3 className="mb-3 text-lg">$10.49 <span className="line-through text-gray-400">$15.49</span></h3>
          <p className="mb-5 text-sm md:text-base text-gray-200">
            Stay organized and on top of your schedule with our Weekly Planner Notebook.
            This meticulously designed notebook offers a convenient layout to plan your week effectively.
          </p>
          <button className="bg-white text-black px-6 py-3 rounded hover:bg-gray-200">
            Go to products
          </button>
        </div>
        <button className="rounded-full absolute top-6 right-6 md:top-10 md:right-10 h-16 w-16 md:h-20 md:w-20 bg-black text-white border border-white">
          NR 1
        </button>
      </div>
  )
}

export default Month