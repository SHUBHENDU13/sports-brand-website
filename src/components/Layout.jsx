
import React from 'react'
import Navbar from './screens/navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './screens/footer/Footer'

function Layout() {
  return (
    <>
      <Navbar/>
      <Outlet />
      <Footer/>
    </>
  )
}

export default Layout