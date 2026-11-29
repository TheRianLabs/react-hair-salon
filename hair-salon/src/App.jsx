import Header from './components/header'
import Hero from './components/hero'
import About from './components/about'
import Services from './components/services'
import Gallery from './components/gallery'
import Reviews from './components/reviews'

function App() {

  return (
    <div className='bg-[#FFFCFA]'>
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Reviews />
    </div>
  )
}

export default App
