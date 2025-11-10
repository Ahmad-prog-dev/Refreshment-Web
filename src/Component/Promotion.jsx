import React from 'react'
import f2 from '../assets/f2.png'
import f6 from '../assets/f6.png'
import { FaShoppingCart } from 'react-icons/fa'
const Promotion = () => {
  return (
   <div className="promotion flex justify-around flex-wrap p-5 bg-[antiquewhite]">
    <div className="procard bg-[#1a1a1a] rounded-[10px] w-[45%] my-5 mx-0 flex items-center p-5 text-white shadow-md shadow-black max-md:w-full max-md:flex-col max-md:text-center">
      <img src={f2} className="rounded-full w-37.5 h-37.5 object-cover mr-5 max-md:mb-5 max-md:mr-0" />
      <div className="procontent">
        <div className="protitle font-[Brush_Script_MT] text-[24px]">Tasty Thursday</div>
        <div className="prodis text-[32px] my-2.5 mx-0">20% off</div>
        <button className="orderbtn bg-[#ffa500] flex items-center gap-2  border-none rounded-[50px] px-5 py-2.5 transition-all duration-300 ease-in-out cursor-pointer text-white hover:bg-[#ffa500] font-bold">Order Now <FaShoppingCart/></button>
      </div>
    </div>
    <div className="procard bg-[#1a1a1a] rounded-[10px] w-[45%] my-5 mx-0 flex items-center p-5 text-white shadow-md shadow-black max-md:w-full max-md:flex-col max-md:text-center">
      <img src={f6} className="rounded-full w-37.5 h-37.5 object-cover mr-5 max-md:mb-5 max-md:mr-0" />
      <div className="procontent flex-1">
        <div className="protitle font-[Brush_Script_MT] text-[24px]">Pizza Days</div>
        <div className="prodis text-[32px] my-2.5 mx-0">15% off</div>
        <button className="orderbtn bg-[#ffa500] flex items-center gap-2  border-none rounded-[50px] px-5 py-2.5 transition-all duration-300 ease-in-out cursor-pointer text-white hover:bg-[#ffa500] font-bold">Order Now <FaShoppingCart/></button>
      </div>
    </div>
   </div>
  )
}

export default Promotion