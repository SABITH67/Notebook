import React from 'react'

function NoteBookBox({ title , content  }) {
    return (
        <div >
            <h1 className="font-medium text-lg">{title}</h1>
            <p>{content}</p>
        </div>
    )
}

export default NoteBookBox
