import { useRef, useEffect, useState } from 'react';

const Abu = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  
  // State untuk hover effect
  const [mousePositions, setMousePositions] = useState({
    image1: { x: 0, y: 0, isHovering: false },
    image2: { x: 0, y: 0, isHovering: false },
    image3: { x: 0, y: 0, isHovering: false }
  });

  const handleMouseMove = (imageKey, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePositions(prev => ({
      ...prev,
      [imageKey]: {
        ...prev[imageKey],
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    }));
  };

  const handleMouseEnter = (imageKey) => {
    setMousePositions(prev => ({
      ...prev,
      [imageKey]: {
        ...prev[imageKey],
        isHovering: true
      }
    }));
  };

  const handleMouseLeave = (imageKey) => {
    setMousePositions(prev => ({
      ...prev,
      [imageKey]: {
        ...prev[imageKey],
        isHovering: false
      }
    }));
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
      // Animasi untuk judul utama
      if (titleRef.current) {
        titleRef.current.style.transform = 'translateY(60px)';
        titleRef.current.style.opacity = '0';
        titleRef.current.style.transition = 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
          titleRef.current.style.transform = 'translateY(0px)';
          titleRef.current.style.opacity = '1';
        }, 100);
      }

      // Animasi untuk kontainer utama
      if (contentRef.current) {
        contentRef.current.style.transform = 'translateY(50px)';
        contentRef.current.style.opacity = '0';
        contentRef.current.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s';
        
        setTimeout(() => {
          contentRef.current.style.transform = 'translateY(0px)';
          contentRef.current.style.opacity = '1';
        }, 400);
      }

      // Animasi stagger untuk elemen anak
      const children = document.querySelectorAll('.fade-in-child');
      children.forEach((child, index) => {
        child.style.transform = 'translateY(30px)';
        child.style.opacity = '0';
        child.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${0.6 + index * 0.2}s`;
        
        setTimeout(() => {
          child.style.transform = 'translateY(0px)';
          child.style.opacity = '1';
        }, 700 + index * 200);
      });
    };

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-black text-white font-mono overflow-hidden px-6 sm:px-8 md:px-12 py-24">
      <div className="max-w-7xl mx-auto relative">

        {/* Judul utama */}
        <h2
          ref={titleRef}
          className="text-4xl md:text-5xl lg:text-6xl font-light mb-20 text-center lg:text-left opacity-0"
        >
          IT'S NOT JUST A PROFESSION, IT'S A WAY OF THINKING.
        </h2>

        {/* Kontainer Grid Utama */}
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center opacity-0">
          
          {/* Kolom Kiri: Komposisi Gambar (3/5 dari lebar grid) */}
          <div className="lg:col-span-3 relative fade-in-child">
            <div className="grid grid-cols-2 gap-4 h-[500px]">
              <div className="space-y-4">
                <div 
                  className="h-[240px] overflow-hidden relative cursor-none"
                  onMouseMove={(e) => handleMouseMove('image1', e)}
                  onMouseEnter={() => handleMouseEnter('image1')}
                  onMouseLeave={() => handleMouseLeave('image1')}
                >
                  <img
                    src="./img/gan.jpeg"
                    alt="Design Collaboration Workspace"
                    className="w-full h-full object-cover filter grayscale transition-all duration-300"
                  />
                  
                  {mousePositions.image1.isHovering && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        maskImage: `radial-gradient(circle 80px at ${mousePositions.image1.x}px ${mousePositions.image1.y}px, black 0%, black 70%, transparent 100%)`,
                        WebkitMaskImage: `radial-gradient(circle 80px at ${mousePositions.image1.x}px ${mousePositions.image1.y}px, black 0%, black 70%, transparent 100%)`
                      }}
                    >
                      <img
                        src="./img/gan.jpeg"
                        alt="Design Collaboration Workspace"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
                
                <div 
                  className="h-[240px] overflow-hidden relative cursor-none"
                  onMouseMove={(e) => handleMouseMove('image2', e)}
                  onMouseEnter={() => handleMouseEnter('image2')}
                  onMouseLeave={() => handleMouseLeave('image2')}
                >
                  <img
                    src="./img/6.jpeg"
                    alt="UI/UX Designer Portrait"
                    className="w-full h-full object-cover filter grayscale transition-all duration-300"
                  />
                  
                  {mousePositions.image2.isHovering && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        maskImage: `radial-gradient(circle 80px at ${mousePositions.image2.x}px ${mousePositions.image2.y}px, black 0%, black 70%, transparent 100%)`,
                        WebkitMaskImage: `radial-gradient(circle 80px at ${mousePositions.image2.x}px ${mousePositions.image2.y}px, black 0%, black 70%, transparent 100%)`
                      }}
                    >
                      <img
                        src="./img/6.jpeg"
                        alt="UI/UX Designer Portrait"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div 
                className="h-full overflow-hidden relative cursor-none"
                onMouseMove={(e) => handleMouseMove('image3', e)}
                onMouseEnter={() => handleMouseEnter('image3')}
                onMouseLeave={() => handleMouseLeave('image3')}
              >
                <img
                  src="./img/3.jpeg"
                  alt="Creative Process"
                  className="w-full h-full object-cover filter grayscale transition-all duration-300"
                />
                
                {mousePositions.image3.isHovering && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      maskImage: `radial-gradient(circle 80px at ${mousePositions.image3.x}px ${mousePositions.image3.y}px, black 0%, black 70%, transparent 100%)`,
                      WebkitMaskImage: `radial-gradient(circle 80px at ${mousePositions.image3.x}px ${mousePositions.image3.y}px, black 0%, black 70%, transparent 100%)`
                    }}
                  >
                    <img
                      src="./img/3.jpeg"
                      alt="Creative Process"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Teks Filosofi (2/5 dari lebar grid) */}
          <div className="lg:col-span-2">
            <div className="fade-in-child">
              <p className="text-gray-400 text-base mb-4 tracking-widest">
                DESIGN PHILOSOPHY ↘
              </p>
              <p className="text-lg mb-8 leading-relaxed">
                I believe in clarity, meaning, and functionality—a philosophy that extends beyond the screen. For me, design is a constant observation of how people interact with space, technology, and objects.
              </p>
            </div>
            <div className="fade-in-child">
              <p className="text-lg leading-relaxed">
                This leads me to conscious minimalism: crafting simple, intuitive interfaces with deep meaning, leaving only what works and resonates. It's about finding true pleasure in the essential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Abu;