import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/Campus/Campus'
import Testimonoals from './components/Testimonoals/Testimonoals'
import Contact from './components/Contact/Contact'

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <div className='container'>
        <Title subTitle='Our Program' title='What We Offer' />
        <Programs />
        <About />
        <Title subTitle='Gallery' title='Campus Photos' />
        <Campus/>
        <Title subTitle='TESTIMONIALS' title='What Student Says' />
        <Testimonoals/>
        <Title subTitle='Contact Us' title='Get in Touch' />
        <Contact/>
      </div>
    </>
  )
}

export default App
