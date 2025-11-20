import React from 'react'

function Navbar() {
  return (
    <nav className="py-6 px-6 md:px-16 lg:px-32 xl:px-64">
      <div className="flex items-center justify-between w-full">
        <h3 className="text-lg font-bold text-black">NoteMaster</h3>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li className="text-black hover:underline cursor-pointer">Memoir Collection</li>
          <li className="text-black hover:underline cursor-pointer">Masterpiece Collection</li>
          <li className="text-black hover:underline cursor-pointer">Inspire Collection</li>
          <li className="text-black hover:underline cursor-pointer">New</li>
          <li className="text-black hover:underline cursor-pointer">Bestsellers</li>
        </ul>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-2xl">☰</button>
      </div>
    </nav>

  )
}

export default Navbar