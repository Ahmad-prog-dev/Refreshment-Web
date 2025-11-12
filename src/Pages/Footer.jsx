import React from 'react'
import { FaFacebook, FaGoogle, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'


const Footer = () => {
  return (
   <div className="py-20">
    <div className="container mx-auto px-6 sm:px-12 md:px-24 lg:px-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <div className="mb-4">
                    <span className='text-gray-800 text-3xl font-semibold'>Brightmatter.io</span>
                    <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                </div>
                <p className='mb-4 text-gray-700'>Whether you're launching a new business or looking to elevate your existing brand.</p>
                <div className='flex items-center gap-6 py-2 font-semibold text-gray-700'>
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#work">Our Work</a>
                    <a href="#contact">Contact Us</a>
                </div>
            </div>
            <div>
                <h3 className='text-gray-700 text-xl font-semibold mb-3'>Subscribe to our newsletters</h3>
                <p className='text-sm text-gray-700'>The latest news, articles, and resources, sent to your inbox weekly.</p>
                <div className='mt-4 flex flex-col md:flex-row items-start gap-2'>
                    <input type="text" placeholder='Enter your email' className='w-full px-6 py-3 border border-yellow-400 rounded ouline-none placeholder:text-sm placeholder:text-gray-700'/>
                    <button className='px-6 py-3 bg-yellow-400 rounded text-gray-700 font-semibold cursor-pointer'>Subscribe</button>
                </div>
            </div>
             </div>
             <div className='mt-6 border-t border-t-gray-600 py-4 flex flex-col md:flex-row items-start gap-6 justify-between'>
                <p className='text-gray-600'>Copyright 2025 @ Things - All Right Reserved.</p>
                <div className='flex gap-4 text-yellow-400 items-center text-xl '>
                    <FaFacebook className='cursor-pointer'/>
                    <FaTwitter className='cursor-pointer'/>
                    <FaInstagram className='cursor-pointer'/>
                    <FaLinkedin className='cursor-pointer'/>
                    <FaGoogle className='cursor-pointer'/>
                </div>
             </div>
    </div>
   </div>
  )
}

export default Footer