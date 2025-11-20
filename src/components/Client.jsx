import React from 'react'
import ClientBox from './ClientBox'
import img1 from "../assets/Screenshot 2025-10-09 134701.png";
function Client() {
    return (
        <div className="flex flex-col gap-5 lg:flex-row px-6 md:px-16 lg:px-32 xl:px-64 py-20 bg-gray-300">
            <div className="pb-6 lg:pb-0">
                <h1 className="font-bold text-3xl md:text-4xl pb-5">
                    Clients about our products
                </h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                <ClientBox content={' The Weekly Planner Notebook from NoteMaster has transformed how I organize my schedule. The layout is intuitive, and the compact size makes it easy to carry everywhere. '} img={img1} h4={'jane doe'}  />
                <ClientBox content={' The Weekly Planner Notebook from NoteMaster has transformed how I organize my schedule. The layout is intuitive, and the compact size makes it easy to carry everywhere. '} img={img1} h4={'jane doe'} />
                <ClientBox content={' The Weekly Planner Notebook from NoteMaster has transformed how I organize my schedule. The layout is intuitive, and the compact size makes it easy to carry everywhere. '} img={img1} h4={'jane doe'} />
                <ClientBox content={' The Weekly Planner Notebook from NoteMaster has transformed how I organize my schedule. The layout is intuitive, and the compact size makes it easy to carry everywhere. '} img={img1} h4={'jane doe'} />
            </div>
        </div>
    )
}

export default Client
