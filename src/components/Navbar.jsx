// Navbar.jsx
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [activeItem, setActiveItem] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'ABOUT ME', key: 'about' },
    { label: 'WORKS', key: 'works' },
    { label: 'SERVICES', key: 'services' },
    { label: 'CONNECT', key: 'connect' }
  ];

  // Fungsi untuk menangani navigasi
  const handleNavigation = (sectionKey) => {
    if (location.pathname !== '/') {
      // Jika tidak di halaman beranda, navigasi ke beranda dulu
      navigate('/', { state: { scrollTo: sectionKey } });
    } else {
      // Jika sudah di beranda, scroll ke section yang sesuai
      scrollToSection(sectionKey);
    }
  };

  // Fungsi untuk scroll ke section tertentu
  const scrollToSection = (sectionKey) => {
    let sectionId;
    switch (sectionKey) {
      case 'about':
        sectionId = 'about-section';
        break;
      case 'works':
        sectionId = 'work-section';
        break;
      case 'connect':
        sectionId = 'connect-section';
        break;
      default:
        return;
    }

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="w-full py-6 px-8">
      <div className="w-full flex items-center justify-between">
        {/* Logo Section */}
        <div className="relative group cursor-pointer">
          <Link to="/">
            <div className="text-2xl font-bold text-black tracking-[0.2em] font-mono">
              <div className="relative overflow-hidden">
                <span className="inline-block transition-all duration-500 group-hover:-translate-y-full group-hover:scale-105">
                  Muchamad
                </span>
                <span className="absolute top-0 left-0 inline-block transition-all duration-500 translate-y-full group-hover:translate-y-0 text-white bg-black px-1">
                  Muchamad
                </span>
              </div>
              <div className="relative overflow-hidden">
                <span className="inline-block transition-all duration-500 group-hover:-translate-y-full group-hover:scale-105">
                  Dzaki
                </span>
                <span className="absolute top-0 left-0 inline-block transition-all duration-500 translate-y-full group-hover:translate-y-0 text-white bg-black px-1">
                  Dzaki
                </span>
              </div>
            </div>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-500 group-hover:w-full">
              <div className="absolute inset-0 bg-black animate-pulse opacity-0 group-hover:opacity-100"></div>
            </div>
            
            {/* Futuristic corner brackets */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-black opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"></div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-black opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"></div>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center space-x-16">
          {navItems.map((item) => (
            <div
              key={item.key}
              className="relative group cursor-pointer"
              onMouseEnter={() => setActiveItem(item.key)}
              onMouseLeave={() => setActiveItem('')}
              onClick={() => handleNavigation(item.key)}
            >
              <div className="relative overflow-hidden py-2 px-4">
                <span className="inline-block text-gray-800 font-mono font-bold tracking-[0.15em] text-sm transition-all duration-500 group-hover:text-black group-hover:scale-105">
                  [ {item.label} ]
                </span>
                
                {/* Background fill effect */}
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 -z-10"></div>
                
                {/* Animated border lines */}
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
                <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
                
                {/* Futuristic corner accents */}
                <div className="absolute -top-1 -left-1 w-2 h-2 border-l border-t border-gray-400 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:border-white"></div>
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-r border-b border-gray-400 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:border-white"></div>
                
                {/* Data stream effect */}
                <div className="absolute top-1/2 left-0 w-full h-px opacity-0 transition-all duration-1000 group-hover:opacity-20">
                  <div className="w-2 h-px bg-black animate-ping"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Button */}
        <div className="relative group cursor-pointer">
          <Link to="/contact">
            <div className="relative overflow-hidden">
              <button className="bg-white border-2 border-black px-8 py-3 text-sm font-mono font-bold text-black tracking-[0.1em] transition-all duration-500 hover:text-white relative overflow-hidden">
                <span className="relative z-10 flex items-center space-x-3">
                  <span>DOWNLOAD CV</span>
                  <ArrowUpRight size={16} className="transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
                </span>
                
                {/* Animated background fill */}
                <div className="absolute inset-0 bg-black transform -translate-x-full transition-transform duration-500 group-hover:translate-x-0"></div>
                
                {/* Scanning line effect */}
                <div className="absolute top-0 left-0 w-0.5 h-full bg-white opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:left-full"></div>
                
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-black transition-all duration-500 group-hover:border-white group-hover:scale-125"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-black transition-all duration-500 group-hover:border-white group-hover:scale-125"></div>
              </button>
              
              {/* Outer glow effect */}
              <div className="absolute -inset-1 bg-black opacity-0 blur transition-opacity duration-500 group-hover:opacity-10 -z-10"></div>
            </div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden relative group cursor-pointer">
          <button className="w-10 h-10 flex flex-col justify-center items-center space-y-1.5 transition-all duration-500 hover:scale-110 border border-transparent hover:border-black p-2">
            <div className="w-6 h-0.5 bg-black transition-all duration-500 group-hover:bg-white origin-center group-hover:rotate-45 group-hover:translate-y-2"></div>
            <div className="w-6 h-0.5 bg-black transition-all duration-300 group-hover:opacity-0"></div>
            <div className="w-6 h-0.5 bg-black transition-all duration-500 group-hover:bg-white origin-center group-hover:-rotate-45 group-hover:-translate-y-2"></div>
            
            {/* Background for hamburger */}
            <div className="absolute inset-0 bg-black transform scale-0 transition-transform duration-500 group-hover:scale-100 -z-10"></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className="md:hidden mt-8 space-y-6 border-t border-gray-200 pt-8 opacity-0 max-h-0 overflow-hidden transition-all duration-500 hover:opacity-100 hover:max-h-96">
        {navItems.map((item, index) => (
          <div
            key={item.key}
            className="relative group cursor-pointer transform translate-x-8 transition-all duration-500 hover:translate-x-0 flex items-center justify-between"
            style={{ transitionDelay: `${index * 100}ms` }}
            onClick={() => handleNavigation(item.key)}
          >
            <span className="block text-black font-mono font-bold py-3 tracking-[0.1em] transition-all duration-500 group-hover:text-white group-hover:bg-black group-hover:px-4">
              [ {item.label} ]
            </span>
            <ArrowUpRight 
              size={16} 
              className="text-gray-400 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:text-white group-hover:translate-x-2" 
            />
            
            {/* Mobile item background */}
            <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 -z-10"></div>
          </div>
        ))}
        
        {/* Mobile Contact Button */}
        <div className="pt-6 border-t border-gray-200">
          <Link to="/contact">
            <button className="w-full flex items-center justify-between bg-black text-white px-6 py-4 font-mono font-bold tracking-[0.1em] transition-all duration-500 hover:bg-white hover:text-black hover:border-2 hover:border-black relative overflow-hidden group">
              <span className="relative z-10">DOWNLOAD CV</span>
              <ArrowUpRight size={16} className="relative z-10 transition-transform duration-500 group-hover:scale-125" />
              
              {/* Mobile button scan line */}
              <div className="absolute top-0 left-0 w-0.5 h-full bg-gray-400 opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:left-full"></div>
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;