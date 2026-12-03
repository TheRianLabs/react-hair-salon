import { useEffect } from 'react'

import AOS from 'aos'
import 'aos/dist/aos.css'

import Header from './components/header'
import Hero from './components/hero'
import About from './components/about'
import Services from './components/services'
import Gallery from './components/gallery'
import Reviews from './components/reviews'
import Contact from './components/contact'
import Location from './components/location'
import Footer from './components/footer'

function App() {
  useEffect(() => {

    AOS.init({
      duration: 6000,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }, []);

  return (
    <div className='bg-[#FFFCFA]'>
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Reviews />
      <Contact />
      <Location />
      <Footer />
    </div>
  )
}

export default App
