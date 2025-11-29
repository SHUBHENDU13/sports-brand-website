import React from 'react'
import { useNavigate } from 'react-router-dom'

function Tile({title}) {

    const navigate = useNavigate()

    const handleItemPress = () => {
        navigate(`/item?${title}`, {state: { itemId: title, pageTitle: 'TITLE' }})
    }

  return (
    <div 
        onClick={handleItemPress}
        className='flex w-[200px] h-[150px] bg-blue-950 text-white m-2 justify-center items-center flex-shrink-0 rounded-2xl hover:shadow hover:shadow-slate-500 hover:opacity-90 hover:scale-105'>
        {title}
    </div>
  )
}

export default Tile