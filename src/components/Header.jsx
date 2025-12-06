import { useState } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-gray-800 sticky top-0 z-50 shadow-lg">
      {/* Top Contact Bar */}
      <div className="bg-gray-700 py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm text-white">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>Daltonganj</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>9297616440</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="hover:text-gray-300 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="bg-gray-900 hover:bg-gray-950 text-white px-4 py-1.5 rounded text-sm font-medium transition">
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center justify-center flex-1 md:flex-none">
              <div className="relative">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-red-600 bg-white flex items-center justify-center shadow-lg">
                  <div className="text-center">
                    <span className="text-2xl md:text-3xl font-bold text-red-600 block leading-tight">MS</span>
                    <span className="text-xs md:text-sm font-bold text-red-600">TRAVELS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
              <a href="#home" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium">Home</a>
              <a href="#about" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium flex items-center">
                About
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#packages" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium flex items-center">
                Tour Package
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#news" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium flex items-center">
                Latest news
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#gallery" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium flex items-center">
                Gallery
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#more" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium flex items-center">
                More
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#contact" className="text-white hover:bg-gray-700 px-4 py-2 rounded transition font-medium">Contact</a>
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="text-white hover:text-gray-300 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="bg-gray-900 hover:bg-gray-950 text-white px-4 py-2 rounded text-sm font-medium transition">
                Book Appointment
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 space-y-2 border-t border-gray-700 pt-4">
              <a href="#home" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">Home</a>
              <a href="#about" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">About</a>
              <a href="#packages" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">Tour Package</a>
              <a href="#news" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">Latest news</a>
              <a href="#gallery" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">Gallery</a>
              <a href="#more" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">More</a>
              <a href="#contact" className="block text-white hover:bg-gray-700 px-4 py-2 rounded transition">Contact</a>
              <button className="w-full bg-gray-900 text-white px-4 py-2 rounded text-sm font-medium hover:bg-gray-950 transition mt-2">
                Book Appointment
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Header

