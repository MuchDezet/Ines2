import React from 'react';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer 
      className="bg-white text-black min-h-screen flex flex-col justify-between pt-12 sm:pt-20 lg:pt-30 pb-0 overflow-x-hidden"
      style={{
        position: 'relative',
        zIndex: 30,
        width: '100vw',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw'
      }}
    >
      {/* Header Section - Reorganized */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8 px-6 sm:px-10 lg:px-20">
        {/* Navigation Menu */}
        <nav className="mb-8 lg:mb-0 w-full lg:w-auto">
          <ul className="space-y-4 text-left">
            <li>
              <a href="#" className="relative group cursor-pointer overflow-hidden py-1 px-4 inline-block">
                <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
                  [ ABOUT ME ]
                </span>
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></div>
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
                <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
              </a>
            </li>
            <li>
              <a href="#" className="relative group cursor-pointer overflow-hidden py-1 px-4 inline-block">
                <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
                  [ WORKS ]
                </span>
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></div>
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
                <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
              </a>
            </li>
            <li>
              <a href="#" className="relative group cursor-pointer overflow-hidden py-1 px-4 inline-block">
                <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
                  [ SERVICES ]
                </span>
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></div>
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
                <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
              </a>
            </li>
            <li>
              <a href="#" className="relative group cursor-pointer overflow-hidden py-1 px-4 inline-block">
                <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
                  [ CONNECT ]
                </span>
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></div>
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
                <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
                <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
              </a>
            </li>
          </ul>
        </nav>

        {/* Contact Info - Moved to Right */}
        <div className="text-left lg:text-right w-full lg:w-auto">
          <div className="text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-bold mb-2 break-words">
            +62 813-1508-1316
          </div>
          <div className="text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-bold mb-8 sm:mb-12 break-words">
            dzakirafa79@gmail.com
          </div>
          
          {/* Social Links - Responsive */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-end mb-6">
            <a href="https://www.instagram.com/muchdzf?igsh=MWZjN2wxMXVvenluMw==" target="_blank" rel="noopener noreferrer" className="social-link group relative flex items-center gap-2 sm:gap-3 text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium px-4 sm:px-6 py-2 sm:py-3 overflow-hidden">
              <span className="relative z-10 transition-all duration-500 group-hover:text-white">INSTAGRAM</span>
              <div className="relative z-10 transform transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight size={16} className="sm:w-5 sm:h-5 transition-all duration-500 group-hover:rotate-12" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              <div className="absolute top-0 left-0 w-10 h-full bg-white opacity-30 -skew-x-12 transform -translate-x-40 group-hover:translate-x-96 transition-transform duration-1000"></div>
            </a>
            
            <a href="https://t.me/muchmd" target="_blank" rel="noopener noreferrer" className="social-link group relative flex items-center gap-2 sm:gap-3 text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium px-4 sm:px-6 py-2 sm:py-3 overflow-hidden">
              <span className="relative z-10 transition-all duration-500 group-hover:text-white">TELEGRAM</span>
              <div className="relative z-10 transform transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight size={16} className="sm:w-5 sm:h-5 transition-all duration-500 group-hover:rotate-12" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              <div className="absolute top-0 left-0 w-10 h-full bg-white opacity-30 -skew-x-12 transform -translate-x-40 group-hover:translate-x-96 transition-transform duration-1000"></div>
            </a>
            
            <a href="https://www.tiktok.com/@mumuchyst?_r=1&_t=ZS-93FCz1L1wBQ" target="_blank" rel="noopener noreferrer" className="social-link group relative flex items-center gap-2 sm:gap-3 text-lg sm:text-xl lg:text-2xl xl:text-3xl font-medium px-4 sm:px-6 py-2 sm:py-3 overflow-hidden">
              <span className="relative z-10 transition-all duration-500 group-hover:text-white">TIKTOK</span>
              <div className="relative z-10 transform transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight size={16} className="sm:w-5 sm:h-5 transition-all duration-500 group-hover:rotate-12" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white transform origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              <div className="absolute top-0 left-0 w-10 h-full bg-white opacity-30 -skew-x-12 transform -translate-x-40 group-hover:translate-x-96 transition-transform duration-1000"></div>
            </a>
          </div>

          {/* Address - Below Contact Info */}
          <div className="text-left lg:text-right text-xs sm:text-sm text-gray-600">
            <div className="flex items-center justify-start lg:justify-end gap-2 mb-1">
              <MapPin size={14} className="sm:w-4 sm:h-4" />
              <span>Address:</span>
            </div>
            <div>Kebagusan Street, No. 1</div>
            <div>Jakarta, Indonesia</div>
          </div>
        </div>
      </div>

      {/* Main Brand Section - PERUBAHAN UTAMA DI SINI */}
      <div className="flex-grow flex items-center justify-end px-6 sm:px-10 lg:px-20 py-8 overflow-hidden">
        <h1 
          className="text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[15rem] font-black leading-[0.8] tracking-tighter text-right uppercase"
          style={{ 
            fontFamily: 'Impact, Arial Black, sans-serif',
            color: '#000000'
          }}
        >
          MUCHAMAD DZAKI
        </h1>
      </div>

      {/* Footer Info */}
      <div className="flex flex-col gap-8">
        {/* Portfolio Links - Responsive */}
        <div className="flex flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-center lg:justify-start px-6 sm:px-10 lg:px-20">
          <a href="#" className="relative group cursor-pointer overflow-hidden py-2 px-3 sm:px-4">
            <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
              [ DRIBBBLE ]
            </span>
            <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
            <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
            <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
            <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
          </a>
          <a href="#" className="relative group cursor-pointer overflow-hidden py-2 px-3 sm:px-4">
            <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
              [ BEHANCE ]
            </span>
            <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
            <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
            <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
            <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
          </a>
          <a href="#" className="relative group cursor-pointer overflow-hidden py-2 px-3 sm:px-4">
            <span className="inline-block text-gray-800 font-mono font-bold tracking-widest text-xs sm:text-sm transition-all duration-500 group-hover:text-white group-hover:scale-105 relative z-10">
              [ LINKEDIN ]
            </span>
            <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
            <div className="absolute top-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0.5 bg-black transition-all duration-300 delay-100 group-hover:w-full"></div>
            <div className="absolute left-0 top-0 h-0 w-0.5 bg-black transition-all duration-300 delay-75 group-hover:h-full"></div>
            <div className="absolute right-0 bottom-0 h-0 w-0.5 bg-black transition-all duration-300 delay-150 group-hover:h-full"></div>
          </a>
        </div>

        {/* Bottom Info - Paling Bawah Tanpa Jarak */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 border-t border-gray-300 py-4 px-6 sm:px-10 lg:px-20 bg-white">
          <div className="flex items-center gap-2">
            <Clock size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Jakarta, Indonesia : (GMT+7) 16:23</span>
          </div>
          <div className="whitespace-nowrap">© All Right Reserved. 2025 - 2026 Muchamaddzaki</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;