import { useEffect, useRef, useState } from 'react';

const About = () => {
  const profileImage = "./img/gannn.jpeg"; // Ganti dengan path gambar Anda
  
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const nameRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  // State untuk hover effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateElements();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const animateElements = () => {
      const animateElement = (ref, delay, transform = 'translateY(30px)') => {
        if (ref.current) {
          ref.current.style.transform = transform;
          ref.current.style.opacity = '0';
          ref.current.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`;
          
          setTimeout(() => {
            ref.current.style.transform = 'translate(0)';
            ref.current.style.opacity = '1';
          }, (delay * 1000) + 100);
        }
      };

      animateElement(titleRef, 0.2);
      animateElement(nameRef, 0.4, 'translateX(-30px)');
      animateElement(contentRef, 0.6);
      animateElement(imageRef, 0.8, 'translateX(30px)');
    };

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      id="about-section"
      ref={sectionRef}
      className="min-h-screen bg-black text-white py-20 px-6 font-mono"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div ref={titleRef} className="mb-16">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-px bg-amber-400"></div>
            <span className="text-xs tracking-widest text-amber-400">ABOUT</span>
          </div>
          <h2 className="text-2xl tracking-widest text-gray-400">PORTFOLIO SECTION</h2>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          
          {/* Left Column - Personal Info */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Name & Title */}
            <div ref={nameRef}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-none mb-4">
                MUCHAMAD<br/>DZAKI
              </h1>
              <p className="text-xl text-amber-400 tracking-wide mb-6">
                SENIOR UX/UI DESIGNER
              </p>
              <div className="w-24 h-px bg-gray-600"></div>
            </div>

            {/* Description & Stats */}
            <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <p className="text-gray-300 leading-relaxed">
                  Transforming complex digital challenges into elegant, user-centered solutions. 
                  Specialized in creating intuitive interfaces for international companies with 
                  focus on user experience and business impact.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-800">
                    <span className="text-sm text-gray-400">EXPERIENCE</span>
                    <span className="text-sm text-white">4+ YEARS</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-800">
                    <span className="text-sm text-gray-400">PROJECTS</span>
                    <span className="text-sm text-white">30+ COMPLETED</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-800">
                    <span className="text-sm text-gray-400">CLIENTS</span>
                    <span className="text-sm text-white">INTERNATIONAL</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm text-gray-400 mb-4 tracking-wider">CORE EXPERTISE</h3>
                  <div className="space-y-2">
                    <div className="text-sm">User Experience Design</div>
                    <div className="text-sm">Interface Design Systems</div>
                    <div className="text-sm">Product Strategy</div>
                    <div className="text-sm">Design Leadership</div>
                    <div className="text-sm">User Research & Testing</div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-4 tracking-wider">TOOLS & METHODS</h3>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                    <div>Figma</div>
                    <div>Sketch</div>
                    <div>Adobe XD</div>
                    <div>Principle</div>
                    <div>InVision</div>
                    <div>Miro</div>
                    <div>Hotjar</div>
                    <div>Maze</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image with Hover Effect */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div 
                className="w-72 h-96 relative cursor-none"
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                ref={imageRef}
              >
                {/* Gambar grayscale sebagai base */}
                <img
                  src={profileImage}
                  alt="Muchamad Dzaki"
                  className="w-full h-full object-cover filter grayscale transition-all duration-300"
                />
                
                {/* Border */}
                <div className="absolute inset-0 border border-gray-700 hover:border-amber-400 transition-colors duration-300"></div>
                
                {/* Gambar berwarna dengan mask circular yang mengikuti mouse */}
                {isHovering && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      maskImage: `radial-gradient(circle 80px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, black 70%, transparent 100%)`,
                      WebkitMaskImage: `radial-gradient(circle 80px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, black 70%, transparent 100%)`
                    }}
                  >
                    <img
                      src={profileImage}
                      alt="Muchamad Dzaki"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;