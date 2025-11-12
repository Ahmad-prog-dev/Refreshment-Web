import React from 'react'
import { work } from '../images/asset'

const Work = () => {
  return (
    <div id='work' className='py-20'>
        <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40 '>
            <div className="text-center mb-16">
                <h1 className='text-4xl md:text-5xl text-gray-700 mb-6 '>Our Latest Work</h1>
                <p>Whether you're launching a new business or looking to elevate your existing brand</p>
            </div>
           <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
            {
                work.map((item)=>(
                    <div key={item.id} className='rounded-xl overflow-hidden border border-yellow-600 hover:scale-105 transition duration-300 cursor-pointer'>
                        <img src={item.image} className='w-full h-[60%]'/>
                        <div className='mt-3 p-6'>
                           <h1 className='text-xl text-gray-700'>{item.title}</h1>
                           <p className='mt-2 text-gray-900 mb-2'>{item.description}</p>
                        </div>

                    </div>
                ))
            }
           </div>
        </div>

    </div>
  )
}

export default Work