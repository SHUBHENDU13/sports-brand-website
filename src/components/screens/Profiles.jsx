import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

function Profiles() {
    const profiles = [1,2,3,4,5]

    return (
        <div className='flex flex-1 flex-row gap-2'>
            <div className='flex flex-col gap-2 w-1/2'>
                {profiles.map((profile) => (
                    <NavLink 
                        key={profile} 
                        to={`/profiles/${profile}`} 
                        className={({ isActive }) => {
                            return ` text-white text-xl py-2 rounded-3xl ${isActive ? 'bg-blue-500' : 'bg-slate-500'}`
                        }}
                        >
                            {profile}
                    </NavLink>
                ))}
            </div>
        <Outlet />
        </div>
    )
}

export default Profiles