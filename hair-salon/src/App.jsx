import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Header from './components/header'
import Hero from './components/hero'
import About from './components/about'
import Services from './components/services'
import Gallery from './components/gallery'
import Reviews from './components/reviews'
import Appointment from './components/appointment'
import Contact from './components/contact'
import Footer from './components/footer'

function App() {
  useEffect(() => {

    AOS.init({
      duration: 900,
      easing: 'ease-out',
      once: true,
      offset: 100
    });

    window.addEventListener('load', AOS.refresh);
    return () => window.removeEventListener('load', AOS.refresh);
  }, []);

  return (
    <div className='bg-[#FFFCFA]'>
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Reviews />
      <Appointment />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
