import React from 'react'


function ClientBox({ content, img, h4 }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm max-w-sm mx-auto">
            <h2>★★★★★</h2>
            <p className="text-base md:text-lg mb-4"> {content}
            </p>
            <div className="flex items-center">
                <img
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt="Client"
                    className="w-12 h-12 rounded-full mr-3"
                />
                <h4 className="font-semibold text-base">Jane Doe</h4>
            </div>
        </div>
    )
}

export default ClientBox