import React from 'react'
import Navbars from '../components/Home/Navbars'
import Hero from '../components/Home/Hero'
import About from '../components/Home/About'
import Services from '../components/Home/Services'
import Footer from '../components/Home/Footer'
import Contact from '../components/Home/Contact'

const HomePage = () => {
  return (
    <div className='scroll-smooth '>
        <Navbars />
        <Hero />
        <About />
        <Services/>
        <Contact />
        <Footer />
    </div>
  )
}

export default HomePage