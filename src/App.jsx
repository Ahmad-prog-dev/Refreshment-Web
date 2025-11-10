import { useState } from 'react'
import './App.css'
import Navbar from './Component/Navbar'
import Header from './Component/Header'
import Promotion from './Component/Promotion'
import Menu from './Component/Menu'
import Burger from './Component/Burger'
import Book from './Component/Book'
import Testimonial from './Component/Testimonial'
import Footer from './Component/Footer'



function App() {
  return (
   <div className='max-md:overflow-x-hidden'>
 <Navbar/>
 <Header/>
 <Promotion/>
 <Menu/>
 <Burger/>
 <Book/>
 <Testimonial/>
 <Footer/>
   </div>
  )
}

export default App
