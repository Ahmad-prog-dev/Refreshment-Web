import React, { useState } from 'react'
import {FaArrowRight, FaBars, FaTimes, } from 'react-icons/fa'
const Navbar = () => {
    let [menu, setMenu] = useState(false)
  return (
    <div className='w-full fixed top-0 z-50 backdrop-blur-2xl'>
        <div className='flex items-center justify-between px-6 py-6 sm:px-12 md:px-24 lg:px-40'>
            <div>
                <span className='text-3xl text-gray-700 font-semibold'>Brightmatter.io</span>
                <div className='w-4 h-4 bg-yellow-400 rounded-full '></div>
            </div>
            <div className='hidden md:flex items-center space-x-6 font-semibold text-gray-700'>
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                 <a href="#work">Our Work </a>
                <a href="#contact">Contact Us</a>
               
            </div>
            <div className='hidden md:block'>
                <button className='px-6 py-2.5 bg-yellow-400 text-gray-700 font-semibold rounded-full cursor-pointer flex items-center gap-2' >
                    Contact Me <FaArrowRight/>
                </button>
            </div>
            <div className='md:hidden z-10'>
                {menu? <FaTimes className='text-xl text-gray-700' onClick={()=>setMenu(!menu)}/>: <FaBars className='text-xl text-gray-700' onClick={()=>setMenu(!menu)}/>}
               
                
            </div>
        </div>
        {
            menu && (
                <div className='md:hidden flex flex-col items-center justify-center space-y-6 fixed bg-yellow-400 text-gray-700 w-64 top-0 right-0 h-screen'>
                    <a onClick={()=>setMenu(!menu)} href="#home">Home</a>
                    <a onClick={()=>setMenu(!menu)} href="#services">Services</a>
                    <a onClick={()=>setMenu(!menu)} href="#work">Our Work</a>
                    <a onClick={()=>setMenu(!menu)} href="#contact">Contact Us</a>
                </div>
            )
        }
    </div>
  )
}

export default Navbar