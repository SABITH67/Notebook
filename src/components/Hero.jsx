import React from 'react'
import img2 from "../assets/pexels-cottonbro-studio-5190600.png";
function Hero() {
  return (
    <div className="py-16 md:py-24 lg:py-32">
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 px-6 md:px-16 lg:px-32 xl:px-64">
        <div className="text-center lg:text-left">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-snug">
            Let's discover our <br /> new notebook collections
          </h1>
          <p className="mb-6 text-gray-700">
            Step into our world where each page holds the promise of new ideas <br className="hidden md:block" />
            and endless possibilities.
          </p>
          <button className="rounded-none border-2 border-gray-800 bg-gray-800 text-white px-6 py-2 hover:bg-gray-700">
            Explore
          </button>
        </div>
        <div className="w-full lg:w-1/2">
          <img src={img2} alt="Notebook collection" className="w-full rounded-lg" />
        </div>
      </div>
    </div>

  )
}

export default Hero