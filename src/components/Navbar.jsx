import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold gradient-text cursor-pointer" onClick={() => scrollToSection('hero')}>
            Hypora
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-white hover:text-hyper-blue transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('brands')}
              className="text-white hover:text-hyper-blue transition-colors duration-300"
            >
              For Brands
            </button>
            <button
              onClick={() => scrollToSection('creators')}
              className="text-white hover:text-hyper-blue transition-colors duration-300"
            >
              For Creators
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-white hover:text-hyper-blue transition-colors duration-300"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2 bg-gradient-to-r from-hyper-blue to-neon-purple rounded-full hover:scale-105 transition-transform duration-300"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 fade-in">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-white hover:text-hyper-blue transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('brands')}
              className="block w-full text-left text-white hover:text-hyper-blue transition-colors"
            >
              For Brands
            </button>
            <button
              onClick={() => scrollToSection('creators')}
              className="block w-full text-left text-white hover:text-hyper-blue transition-colors"
            >
              For Creators
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-white hover:text-hyper-blue transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-6 py-2 bg-gradient-to-r from-hyper-blue to-neon-purple rounded-full"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

