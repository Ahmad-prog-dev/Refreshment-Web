import React, { useState } from 'react'
import client1 from '../assets/client1.jpg'
import client2 from '../assets/client2.jpg'
const Testimonial = () => {
  let testimonial = [
    {name: 'Moana Michell', text:' Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea earum asperiores atque odio molestiae.', image: client1, designation: 'Magna Allique'},
    {name: 'Mike Hamell', text:' Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea earum asperiores atque odio molestiae.', image: client2, designation: 'Consectetur Elit'},
  ]
  let [curren, setCurren] = useState(0);
  let handlePreClick = ()=>{
    setCurren((pre)=>(pre -1 +testimonial.length) % testimonial.length)
  }
  let handleNextClick = ()=>{
    setCurren((pre)=>(pre +1) % testimonial.length)
  }
    return (
    <div className="testslide text-center p-5 ">
      <h2 className='font-[Brush_Script_MT] text-[2.5rem] mb-5 max-md:text-[2rem]'>What Says Our Customers</h2>
      <div className="testcon flex overflow-hidden relative justify-center items-center max-md:flex-col ">
        {testimonial.map((item, index)=>(
          <div key={index} className={`min-w-75 max-w-125 opacity-0 transition-opacity duration-500 ease-in-out ${index===curren?'opacity-[1]':''}`}>
            <p className='text-[1rem] bg-[#2a2a2a] text-white p-5 rounded-[5px] max-md:text-[1rem]'>{item.text}</p>
            <h4 className='text-[1.2rem] mt-2.5 font-bold'>{item.name}</h4>
            <h5 className='text-[1rem] text-gray-500'>{item.designation}</h5>
          </div>
        ))}
      </div>
      <div className="testnav flex justify-center mt-5">
        {testimonial.map((item, ind)=>(
          <img src={item.image} key={ind} alt={item.name} className={`w-15 h-15 rounded-[50%] my-0 mx-2.5 cursor-pointer  border-transparent transition-border duration-300 ease-in-out ${ind===curren?'border-[3px] border-solid':''}`} />
        ))}
      </div>
      <div className="slidecon mt-5 ">
        <button onClick={handlePreClick} className='bg-[#ffa500] border-none rounded-[5px] py-2 px-5 text-white cursor-pointer text-[1.5rem] my-0 mx-2.5'>&lt;</button>
        <button onClick={handleNextClick} className='bg-[#ffa500] border-none rounded-[5px] py-2 px-5 text-white cursor-pointer text-[1.5rem] my-0 mx-2.5'>&gt;</button>
      </div>
    </div>
  )
}

export default Testimonial