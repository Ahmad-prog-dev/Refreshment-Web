import React, { useState } from 'react'
import {FaBars, FaSearch, FaShoppingCart, FaTimes, FaUser} from 'react-icons/fa'
const Navbar = () => {
  let [mobile, setMobile] = useState(false)
  return (
   <nav className='navbar flex justify-between content-center bg-[#333] py-0 px-5 h-15 text-white'>
    <h1 className='logo mt-3 text-[24px] '>Feane</h1>
    <div className={mobile? 'nav-link-mob flex flex-col absolute top-15 left-0 w-full bg-[#333] max-md:z-1 items-center mb-2.5 ':'nav-link flex items-center gap-5 max-md:hidden '}>
      <a className='text-white no-underline transition-all duration-300 ease-in-out hover:text-[#ffa500] max-md:text-white max-md:no-underline max-md:py-2.5 max-md:px-0 max-md:w-full max-md:text-center max-md:hover:bg-[#444]' href="home">Home</a>
      <a className='text-white no-underline transition-all duration-300 ease-in-out hover:text-[#ffa500] max-md:text-white max-md:no-underline max-md:py-2.5 max-md:px-0 max-md:w-full max-md:text-center max-md:hover:bg-[#444]' href="menu">About</a>
      <a className='text-white no-underline transition-all duration-300 ease-in-out hover:text-[#ffa500] max-md:text-white max-md:no-underline max-md:py-2.5 max-md:px-0 max-md:w-full max-md:text-center max-md:hover:bg-[#444]' href="about">Menu</a>
      <a className='text-white no-underline transition-all duration-300 ease-in-out hover:text-[#ffa500] max-md:text-white max-md:no-underline max-md:py-2.5 max-md:px-0 max-md:w-full max-md:text-center max-md:hover:bg-[#444]' href="book">Book Table</a>
      <FaUser className='navicon text-white cursor-pointer relative md:mb-2.5 max-md:mt-1'/>
      <FaShoppingCart className='navicon text-white cursor-pointer relative md:mb-2.5 max-md:mt-1'/>
      <FaSearch className='navicon text-white cursor-pointer relative md:mb-2.5 max-md:mt-1'/>
      <button className='order-button bg-[#ffa500] border-none mt-1.5 rounded-[50px] px-4 font-bold py-2 transition-all duration-300 ease-in-out cursor-pointer text-white hover:bg-[#ffa500] max-md:mt-2.5 max-md:mb-3'>Order Online</button>
    </div>
    <div className='mobile-menu hidden text-[24px] cursor-pointer max-md:flex max-md:items-center' onClick={()=>setMobile(!mobile)}>
      {mobile? <FaTimes />: <FaBars />}
  </div>
   </nav>
  
  )
}

export default Navbar