import React from 'react'
import {Carousel} from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import hero from '../assets/hero-bg.jpg'
const Header = () => {
  return (
   <header className='header min-h-screen flex items-center text-white p-8 box-border' style={{background:`url(${hero}) no-repeat center center/cover`}}>
   <div className="headercont text-center max-w-full w-150 ml-[5%]">
    <Carousel showThumbs={false} showStatus={false} infiniteLoop autoPlay interval={3000} showArrows={false}>
      <div className="slide p-4 rounded-[10px] mb-16">
        <h2>Fast Food Resturant</h2>
        <p className='my-4 mx-0 text-[1.2rem] leading-normal'>Lorem ipsum consectetur adipisicing elit. Aliquid, sapiente atque? Nulla dolores quis beatae at, fugit earum.</p>
        <button className='order-button bg-[#ffa500] border-none rounded-[50px] px-5 py-2.5 transition-all duration-300 ease-in-out cursor-pointer text-white hover:bg-[#ffa500] font-bold '>Order Now</button>
      </div>
      <div className="slide p-4 rounded-[10px] mb-16">
        <h2>Delicious Meals</h2>
        <p className='my-4 mx-0 text-[1.2rem] leading-normal'>Lorem ipsum consectetur adipisicing elit. Aliquid, sapiente atque? Nulla dolores quis beatae at, fugit earum.</p>
        <button className='order-button bg-[#ffa500] border-none rounded-[50px] px-5 py-2.5 transition-all duration-300 ease-in-out cursor-pointer text-white hover:bg-[#ffa500] font-bold'>Order Now</button>
      </div>
      <div className="slide p-10 rounded-[10px] mb-16">
        <h2>Best Burger in Towns</h2>
        <p className='my-4 mx-0 text-[1.2rem] leading-normal'>Lorem ipsum consectetur adipisicing elit. Aliquid, sapiente atque? Nulla dolores quis beatae at, fugit earum.</p>
        <button className='order-button bg-[#ffa500] border-none rounded-[50px] px-5 py-2.5 transition-all duration-300 ease-in-out cursor-pointer text-white hover:bg-[#ffa500] font-bold'>Order Now</button>
      </div>
    </Carousel>

    
   </div>
   </header>
  )
}

export default Header