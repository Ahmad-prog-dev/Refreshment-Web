import React from 'react'
import { teams } from '../images/asset'

const Team = () => {
  return (
    <div id='team' className='py-20 bg-white'>
        <div className="container mx-auto px-6 sm:px-12 md:px-24 lg:px-40 ">
            <div className="text-center mb-16">
                <h1 className='text-4xl md:text-5xl text-gray-700 mb-6'>Meet The Team</h1>
                <p className='max-w-xl mx-auto text-gray-600 text-xl'>Behind every successful project is a passionate and skilled team - and ours is no exception.</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8'>
                {teams.map((item, index)=>(
                    <div key={index} className='rounded-xl overflow-hidden p-4.5 border border-yellow-500 bg-white flex items-center gap-6 hover:scale-105 transition duration-300 cursor-pointer'>
                        <img src={item.image} className='rounded-full w-14 h-14 object-cover'/>
                        <div>
                            <h1 className='text-sm text-gray-700 font-semibold'>{item.name}</h1>
                            <p>{item.designation}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Team