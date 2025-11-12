import React from 'react'
import Hero from './Hero'
import Company from './Company'
import Services from './Services'
import Work from './Work'
import Team from './Team'
import Contact from './Contact'
import Footer from './Footer'


const Home = () => {
  return (
    <div>
        <Hero/>
        <Company/>
        <Services/>
        <Work/>
        <Team/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Home