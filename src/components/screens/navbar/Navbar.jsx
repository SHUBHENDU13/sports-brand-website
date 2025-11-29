import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-slate-600 text-white w-screen md:h-[100px] flex flex-col md:flex-row items-center justify-around'>
        <h2 className='w-1/5 mx-5 justify-center items-center my-2 text-center'>NIKE</h2>
        <div className='flex flex-col md:flex-row justify-around items-center w-3/5 mx-5 my-2 md:text-xl'>
            <div>
                <NavLink 
                    to={'/'} 
                    className={({ isActive }) => {
                        return `${isActive ? 'text-blue-400' : ''}`
                    }}>
                    Home
                </NavLink>
            </div>
            <div>
                <NavLink 
                    to={'/about'} 
                    className={({ isActive }) => {
                        return `${isActive ? 'text-blue-400' : ''}`
                    }}>
                    About
                </NavLink>
            </div>
            <div>
                <NavLink 
                    to={'/contact-us'}
                    className={({ isActive }) => {
                        return `${isActive ? 'text-blue-400': ''}`
                    }}>
                        Contact Us
                    </NavLink>
            </div>
        </div>
        <div className='w-1/5 mx-5 justify-center items-center my-2 text-center'>
            Account section
        </div>
    </div>
  )
}

export default Navbar