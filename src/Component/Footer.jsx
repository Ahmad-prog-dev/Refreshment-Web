import React from 'react'
import {FaMapMarkedAlt, FaPhone, FaEnvelope, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaPinterest} from 'react-icons/fa'
const Footer = () => {
  return (
    <footer className='footer bg-[#222] text-white py-10 px-0 text-center flex flex-col  items-center justify-around'>
      <div className='flex justify-around items-center w-[90%] max-md:flex-col'>
        <div className="footersec mb-5 w-[35%]">
        <h3 className='font-[Brush_Script_MT] text-[24px] mb-2.5'>Contact Us</h3>
        <p className='my-[5px] mx-0 flex gap-5 items-center'><FaMapMarkedAlt /> Location</p>
        <p className='my-[5px] mx-0 flex gap-5 max-md:gap-1'><FaPhone className='max-md:text-[20px]'/> Call +01 123456789</p>
        <p className='my-1 mx-0 flex gap-5'><FaEnvelope /> xyz@gmail.com</p>
      </div>
      <div className="footersec mb-5 flex items-center justify-center flex-col">
        <h3 className='font-[Brush_Script_MT] text-[24px] mb-2.5 w-[30%] '>Frane</h3>
        <p className='my-[5px] w-[50%] '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit aut officia adipisci aliquam deserunt harum quo earum, voluptate sed molestiae suscipit dolorum aperiam.</p>
           </div>
        
        <div className="footersec w-[30%] text-left">
          <h3 className='font-[Brush_Script_MT] text-[24px] mb-2.5 w-full'>Opening Hourse</h3>
          <p className='my-[5px] mx-0'>Everday</p>
          <p className='my-[5px] mx-0'>10.00 Am _10.00 Pm</p>
        </div>
      </div>
      <div className="socail-icon mb-5 mt-[15px] flex gap-5">
          <FaFacebook/>
          <FaTwitter/>
          <FaLinkedin/>
          <FaInstagram/>
          <FaPinterest/>
        </div>
        <div className="footersec">
          <p className='my-[5px] mx-0'>@ 2024 All right Reserved Vy Free Apoorv</p>
          <p className='my-[5px] mx-0'>@ distributed by Apoorv</p>
        </div>
   

    </footer>
  )
}

export default Footer