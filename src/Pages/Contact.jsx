import React from 'react'
import { FaArrowRight, FaEnvelope, FaUser } from 'react-icons/fa'

const Contact = () => {
  return (
    <div id='contact' className='py-20 bg-white'>
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h1 className='text-4xl md:text-5xl text-gray-7 mb-6'>Reach out to us</h1>
                <p className='text-gray-700 max-w-xl mx-auto'>Let's talk! Whether it's a quick question or a big project, we're just a message away.</p>
            </div>
            <div className='max-w-2xl mx-auto'>
                <form>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div>
                            <label className='block mb-2 text-gray-700 '>Your Name</label>
                            <div className='flex items-center gap-4 py-2 pl-4 rounded border border-gray-700'>
                                <FaUser/> <input type="text" placeholder='Enter your name' className='w-full outline-none placeholder:text-gray-600 placeholder:text-sm' />
                            </div>
                        </div>
                        <div>
                            <label className='block mb-2 text-gray-700 '>Your Email</label>
                            <div className='flex items-center gap-4 py-2 pl-4 rounded border border-gray-700'>
                                <FaEnvelope/> <input type="text" placeholder='Enter your email' className='w-full outline-none placeholder:text-gray-600 placeholder:text-sm' />
                            </div>
                        </div>
                    </div>
                    <div className='mt-6'>
                        <label className='block mb-2 text-gray-600'>Your Message</label>
                        <textarea className='w-full h-40 px-6 py-6 outline-none border border-gray-700' placeholder='Enter your message'></textarea>
                    </div>
                    <button className='bg-yellow-400 px-6 py-2.5 rounded-full font-semibold cursor-pointer text-gray-600 flex items-center gap-2 mt-6'>
                       Submit <FaArrowRight/>
                    </button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Contact