import React from 'react'
import About from '../assets/about-img.png'
const Burger = () => {
  return (
   <div className="burgersec bg-[#222] p-5 flex justify-center items-center h-screen text-white box-border">
    <div className="burdercont max-md:flex-col max-md:items-center max-md:text-center max-md:w-full flex flex-wrap justify-center items-center max-w-[1200px] w-full">
      <img src={About} alt="About" className='max-w[44%] max-h-[70vh] object-cover' />
       <div className="burgertext text-left max-w-[50%] p-5 box-border flex-1 min-w-[300px]">
      <h2 className='font-[Brush_Script_MT] text-[2rem] '>We Are Feane</h2>
      <p className='mx-5 my-0 text-[1.1rem] leading-normal  '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Soluta, quibusdam vel! Eveniet perferendis mollitia vero temporibus aliquid excepturi nesciunt pariatur quia voluptatem.</p>
      <div className="readbtn bg-[#ffa500] cursor-pointer text-center border-none rounded-[25px] py-2.5 max-md:w-[65%] max-md:text-center max-md:m-0 max-md:mb-10 w-[33%]  px-5 text-white text-[1rem] mt-3 hover:bg-[#ffa600c5]">Read More</div>
    </div>
    </div>
   
   </div>
  )
}

export default Burger