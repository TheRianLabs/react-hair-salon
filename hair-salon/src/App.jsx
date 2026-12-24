// import { useEffect } from 'react'
// import AOS from 'aos'
// import 'aos/dist/aos.css'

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
  // useEffect(() => {
  //   AOS.init({
  //       duration: 900,
  //       easing: 'ease-out',
  //       once: true,
  //       offset: 100,
  //   });

  //   const refreshAOS = () => {
  //       AOS.refreshHard();
  //   };

  //   // Check whether the page has already finished loading
  //   if (document.readyState === 'complete') {
  //       refreshAOS();
  //   } else {
  //       window.addEventListener('load', refreshAOS, { once: true });
  //   }

  //   // Recalculate positions when images finish loading
  //   const handleImageLoad = () => {
  //       AOS.refresh();
  //   };

  //   document.addEventListener('load', handleImageLoad, true);

  //   return () => {
  //       window.removeEventListener('load', refreshAOS);
  //       document.removeEventListener('load', handleImageLoad, true);
  //   };
  // }, []);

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
