import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // Close menu when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl py-2' : 'bg-gradient-to-r from-gray-100 to-gray-200 py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div className="flex items-center space-x-2">
              <img 
                src='assets/logo.png' 
                alt="Logo" 
                className="h-10 w-50 object-contain" 
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-[#5F9EA0] transition-colors relative group"
            >
              Home
              <span className="absolute bottom-0 left-1/4 w-1/2 h-0.5 bg-[#5F9EA0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link 
              to="/about" 
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-[#5F9EA0] transition-colors relative group"
            >
              About
              <span className="absolute bottom-0 left-1/4 w-1/2 h-0.5 bg-[#5F9EA0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link 
              to="/programs" 
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-[#5F9EA0] transition-colors relative group"
            >
              Programs
              <span className="absolute bottom-0 left-1/4 w-1/2 h-0.5 bg-[#5F9EA0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link 
              to="/events" 
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-[#5F9EA0] transition-colors relative group"
            >
              Events
              <span className="absolute bottom-0 left-1/4 w-1/2 h-0.5 bg-[#5F9EA0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <Link 
              to="/contact" 
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-[#5F9EA0] transition-colors relative group"
            >
              Contact
              <span className="absolute bottom-0 left-1/4 w-1/2 h-0.5 bg-[#5F9EA0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </Link>
            <a 
              href='https://chat.whatsapp.com/EAkIHDgyA6c6Oi0H2BJGwd' 
              className="ml-4 px-5 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              style={{ 
                background: 'linear-gradient(to right, #FFA500, #FFD700)',
                boxShadow: '0 4px 6px rgba(255, 165, 0, 0.2)'
              }}
            >
              Join Community
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-[#5F9EA0] focus:outline-none transition-colors duration-300"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-xl rounded-b-lg">
          <div className="px-2 pt-2 pb-4 space-y-1">
            <Link 
              to="/" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:text-[#5F9EA0] hover:bg-gray-50 transition-colors duration-300"
              onClick={handleLinkClick}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:text-[#5F9EA0] hover:bg-gray-50 transition-colors duration-300"
              onClick={handleLinkClick}
            >
              About
            </Link>
            <Link 
              to="/programs" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:text-[#5F9EA0] hover:bg-gray-50 transition-colors duration-300"
              onClick={handleLinkClick}
            >
              Programs
            </Link>
            <Link 
              to="/events" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:text-[#5F9EA0] hover:bg-gray-50 transition-colors duration-300"
              onClick={handleLinkClick}
            >
              Events
            </Link>
            <Link 
              to="/contact" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-600 hover:text-[#5F9EA0] hover:bg-gray-50 transition-colors duration-300"
              onClick={handleLinkClick}
            >
              Contact
            </Link>
            <div className="px-3 pt-3">
              <a 
                href='https://chat.whatsapp.com/EAkIHDgyA6c6Oi0H2BJGwd' 
                className="w-full px-4 py-3 rounded-full text-base font-medium text-white transition-colors duration-300 shadow-md block text-center" 
                style={{ 
                  background: 'linear-gradient(to right, #FFA500, #FFD700)',
                  boxShadow: '0 4px 6px rgba(255, 165, 0, 0.2)'
                }}
                onClick={handleLinkClick}
              >
                Join Community
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;