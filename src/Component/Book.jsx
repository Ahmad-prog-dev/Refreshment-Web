import React from 'react'

const Book = () => {
  return (
   <div className="boottablesection flex flex-wrap justify-center items-stretch p-5 gap-5 max-md:flex-col">
    <div className="fromcon flex-1 min-w-75 max-w-125">
      <h2 className='font-[Brush_Script_MT] text-[2.5rem] mb-5'>Book A Table</h2>
      <form className='flex flex-col gap-2.5 p-2.5 text-[1rem] border border-solid border-[#ccc] rounded-[5px]'>
        <input className='p-2.5 text-[1rem] border border-solid border-[#ccc] rounded-[5px]' type="text" placeholder='Your Name' readOnly />
        <input className='p-2.5 text-[1rem] border border-solid border-[#ccc] rounded-[5px]' type="tel" placeholder='Phone Number' readOnly />
         <input className='p-2.5 text-[1rem] border border-solid border-[#ccc] rounded-[5px]' type="email" placeholder='Your Email' readOnly />
        <input className='p-2.5 text-[1rem] border border-solid border-[#ccc] rounded-[5px]' type="number" placeholder='How Many Persons?' readOnly />
        <input className='p-2.5 text-[1rem] border border-solid border-[#ccc] rounded-[5px]' type="date" placeholder='dd-mm-yyyy' readOnly />
       <button type='submit' className='bg-[#ffa500] border-none rounded-[20px] py-2.5 px-5 text-white cursor-pointer text-[1rem]'>Book Now</button>
      </form>
    </div>
    <div className="mapcon flex-1 min-w-75 h-100 border border-solid border-[#ccc] rounded-[5px] overflow-hidden ">
     <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13273.369083455413!2d72.69789285!3d33.725964499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1762718497752!5m2!1sen!2s" width="100%" height="100%" allowFullScreen='' aria-hidden='false' tabIndex='0'></iframe>
      
    </div>
   </div>
  )
}

export default Book