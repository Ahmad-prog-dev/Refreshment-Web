import React from 'react'
import profile1 from '../images/profile1.jpg'
import profile2 from '../images/profile2.jpg'
import profile3 from '../images/profile3.avif'
import profile4 from '../images/profile4.webp'
import hero from '../images/hero.avif'
const Hero = () => {
  return (
    <div id='home' className='w-full py-40 font-[gilroy]'>
        <div className="container mx-auto px-6 ">
            <div className='flex items-center mx-auto gap-4 border border-yellow-600 rounded-full pl-2 py-2 w-full text-xs md:text-base md:w-[25%] mb-12'>
                <div className='flex items-center -space-x-3'>
                  <img className='w-8 h-8 rounded-full object-cover object-center' src={profile1} alt="" />
                  <img className='w-8 h-8 rounded-full object-cover object-center' src={profile2} alt="" />
                  <img className='w-8 h-8 rounded-full object-cover object-center' src={profile3} alt="" />
                  <img className='w-8 h-8 rounded-full object-cover object-center' src={profile4} alt="" />
                </div>
                <span className='font-[gilroy]'>Trusted by 20K+ people</span>
            </div>
            <h1 className='text-center text-gray-700 text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6'>
              <span>We Help Brands Grow With</span>
              <br />
              <span className='text-yellow-400'>Performance</span>
              <span>Marketing</span>
            </h1>
            <p className='max-w-xl mx-auto text-2xl  text-gray-800 text-center mb-12'>At our agency, we take price in delivering impactful solutions that combine creativity, strateg, and technology.</p>
            <div className='mb-6 flex items-center justify-center gap-6'>
              <button className='px-6 py-2.5 bg-yellow-400 rounded-full text-gray-700 '>Contact Me</button>
              <button className='px-6 py-2.5 bg-gray-600 rounded-full text-white'>Digital Market</button>
            </div>
            <div className='max-w-5xl mx-auto mt-16 rounded-2xl shadow overflow-hidden'>
              <img className='w-full h-full object-cover ' src={hero} alt="hero image" />
            </div>
        </div>
    </div>
  )
}

export default Hero