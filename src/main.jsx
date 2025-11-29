import { Profiler, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/screens/navbar/Navbar'
import { createBrowserRouter, Router, RouterProvider } from 'react-router-dom'
import Layout from './components/layout'
import Home from './components/screens/Home'
import About from './components/screens/About'
import ContactUs from './components/screens/ContactUs'
import Item from './components/Item'

const router = createBrowserRouter([
  {
    path:'/',
    element: <Layout/>,
    children: [
      {
        path: '',
        element: <Home/>
      },
      {
        path: 'about',
        element: <About/>
      },
      {
        path: 'contact-us',
        element: <ContactUs/>
      },
      {
        path: 'item',
        element: <Item/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
