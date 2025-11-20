import React from 'react'
import CategoryBox from './CategoryBox'
import img3 from "../assets/Screenshot 2025-10-09 134716.png";
import img4 from "../assets/Screenshot 2025-10-09 134729.png";
function Categories() {
    return (
        <div className="bg-white px-6 md:px-16 lg:px-32 xl:px-64 pt-10">
            <h1 className="text-3xl md:text-5xl font-bold mb-10">Categories</h1>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">

                <CategoryBox img={img3} title={'memoir collection'} />
                <CategoryBox img={img4} title={'masterpiece collection'}/>
                <CategoryBox img={img4} title={'inspire collection'}/>
            </div>
        </div>
    )
}

export default Categories