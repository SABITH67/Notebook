import React from 'react'


function CategoryBox({ img, title,}) {
  return (
    <div>
      <img src={img} alt={title} className="rounded-lg mb-3 w-full max-w-sm" />
      <h4 className="font-semibold text-xl md:text-2xl">{title}</h4>
    </div>
  )
}

export default CategoryBox