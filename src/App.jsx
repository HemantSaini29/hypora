import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ForBrands from './components/ForBrands'
import ForCreators from './components/ForCreators'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <About />
      <ForBrands />
      <ForCreators />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

