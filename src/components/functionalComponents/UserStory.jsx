import React, { useState } from 'react'

const colorProfiles = [
    '#1abc9c',
    '#f1c40f',
    '#3498db'
  ]

function UserStory({ imgUrl, name, review }) {

    const [randomColor] = useState(() => colorProfiles[Math.floor(Math.random() * colorProfiles.length)])

    return (
        <div 
            className={`flex flex-row max-w-[350px] max-h-[200px] rounded-2xl border-1 border-slate-500 hover:scale-105`}
            style={{backgroundColor: randomColor}}>
            <img src={imgUrl} alt='profile pic' className='h-[200px] w-[100px] flex-1/2 p-2 rounded-2xl shadow'/>
            <div className='flex flex-col flex-1/2 mx-2 text-[#34495e] justify-center'>
                <h3 className='text-[14px] md:text-[24px] font-bold text-slate-100'>{name}</h3>
                <p className='text-[12px] md:text-[16px]'>{review}</p>
            </div>
        </div>
    )
}

export default UserStory