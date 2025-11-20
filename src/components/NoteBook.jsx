import React from 'react'
import NoteBookBox from './NoteBookBox'

function NoteBook(props) {
    return (
        <div className="flex flex-col lg:flex-row px-6 md:px-16 lg:px-32 xl:px-64 py-16 gap-10">
            <div>
                <h1 className="font-bold text-3xl md:text-4xl mb-4">Why our notebooks?</h1>
            </div>
            <div className="space-y-6 text-gray-800">
                <NoteBookBox title={'Premium quality paper'} content={'Thick, acid-free paper ensures a smooth writing experience without fear of ink bleed-through, making these notebooks ideal for a variety of writing instruments.'} />
                <NoteBookBox title={'Durable cover'} content={'The durable cover protects your notes from wear and tear, ensuring that your thoughts and ideas stay safe inside.'} />
                <NoteBookBox title={'Portable size'} content={'Compact and lightweight, these notebooks are perfect for on-the-go use, fitting easily into bags, backpacks, or pockets'} />
                <NoteBookBox title={'Versatile designs'} content={' With a variety of designs to choose from, including classic patterns and modern motifs, there\'s a notebook to suit every style and preference. '} />
                <NoteBookBox title={'Sewn binding'} content={'The sewn binding provides durability and flexibility, allowing the notebook to lay flat for easy writing and sketching.'} />
            </div>
        </div>

    )
}

export default NoteBook