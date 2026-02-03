import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Ac = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const outroRef = useRef(null);
  const bigTitleRef = useRef(null);

  const text = "RECENT WORK".split("");

  // Data gambar - Hanya 6 gambar
  const images = [
    { id: 1, src: "./img1/loki.png" },
    { id: 2, src: "./img1/ss.png" },
    { id: 3, src: "./img1/lokii.png" },
    { id: 4, src: "./img1/li.png" },
    { id: 5, src: "./img1/po.png" },
    { id: 6, src: "./img1/prt.jpeg" } 
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const textElement = textRef.current;
    const outro = outroRef.current;
    const bigTitle = bigTitleRef.current;

    if (!section || !container || !textElement || !outro || !bigTitle) return;

    // Set initial styles
    gsap.set(section, { backgroundColor: "#000000" });
    gsap.set(textElement.children, { opacity: 0, y: 100 });
    gsap.set(bigTitle, { opacity: 1 });

    // Main timeline for horizontal scroll and background change
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${container.scrollWidth - window.innerWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        refreshPriority: -1,
      }
    });

    // Horizontal scroll
    tl.to(container, {
      x: () => -(container.scrollWidth - window.innerWidth),
      ease: "none",
    });

    // Background color change
    tl.to(section, {
      backgroundColor: "#ffffff",
      ease: "none",
    }, 0);

    // Text reveal animation
    tl.to(textElement.children, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      ease: "power2.out",
    }, 0.2);

    // Big title animation
    tl.to(bigTitle, {
      x: () => window.innerWidth * 0.5,
      scale: 1.2,
      ease: "power1.out",
    }, 0);

    // Outro section animation (from index.html)
    gsap.fromTo(outro.querySelector('h1'), {
      opacity: 0,
      y: 100
    }, {
      opacity: 1,
      y: 0,
      scrollTrigger: {
        trigger: outro,
        start: "top 80%",
        end: "center center",
        scrub: 1
      }
    });

    // Refresh ScrollTrigger on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Framer Motion variants for images
  const imageContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.15
      }
    }
  };

  const imageItem = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      rotateX: 45,
      y: 50
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80,
        duration: 0.8
      }
    }
  };

  return (
    <div className="relative w-full bg-black" id="work-section">
      <div style={{ height: '500vh' }}>
        <section 
          ref={sectionRef}
          className="relative w-full h-screen"
          style={{ 
            backgroundColor: "#000000",
            width: '100vw',
            overflow: 'hidden',
            position: 'relative',
            left: '50%',
            right: '50%',
            marginLeft: '-50vw',
            marginRight: '-50vw'
          }}
        >
          <div 
            ref={containerRef}
            className="flex items-center h-screen will-change-transform"
            style={{ width: "400vw" }}
          >
            {/* Main Gallery Content */}
            <div className="relative w-screen h-screen flex items-center justify-center px-8">
              
              {/* Big Title Text - Memanjang ke kanan */}
              <h1 
                ref={bigTitleRef}
                className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full text-white text-[48vw] font-normal whitespace-nowrap z-0 pointer-events-none"
                style={{ 
                  fontFamily: 'impact',
                  willChange: 'transform'
                }}
              >
                HALL OF FAME
              </h1>
              
              {/* Main Title Text (yang lebih kecil) */}
              <div 
                ref={textRef}
                className="absolute inset-0 flex items-center justify-center z-10"
              >
                <h1 className="flex text-[15vw] md:text-[12vw] font-black uppercase tracking-wider select-none">
                  {text.map((char, i) => (
                    <span 
                      key={i}
                      className="inline-block will-change-transform"
                      style={{ 
                        fontFamily: 'Impact, Arial Black, sans-serif',
                        color: '#1a1a1a',
                        WebkitTextStroke: '2px #000000',
                        textShadow: '0 0 20px rgba(0,0,0,0.5), 0 5px 15px rgba(0,0,0,0.3)',
                        opacity: 0,
                        transform: 'translateY(100px)'
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </h1>
              </div>

              {/* 3D Images Container */}
              <motion.div
                variants={imageContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="absolute inset-0 w-full h-full z-20"
                style={{ perspective: "1200px" }}
              >
                {/* Image 1 - Menimpa huruf M */}
                <motion.div
                  variants={imageItem}
                  className="absolute w-[580px] h-[356px] rounded-xl overflow-hidden shadow-2xl transform-gpu"
                  style={{ 
                    left: '20%',
                    top: '4%',
                    transform: "rotateX(15deg) rotateY(-12deg) rotateZ(2deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <img 
                    src={images[0].src} 
                    alt="Gallery 1"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>

                {/* Image 2 - Menimpa huruf Y */}
                <motion.div
                  variants={imageItem}
                  className="absolute w-[580px] h-[356px] rounded-xl overflow-hidden shadow-2xl transform-gpu"
                  style={{ 
                    left: '45%',
                    top: '60%',
                    transform: "translateX(-50%) rotateX(20deg) rotateY(5deg) rotateZ(-1deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <img 
                    src={images[1].src} 
                    alt="Gallery 2"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>

                {/* Image 3 - Di antara G dan A */}
                <motion.div
                  variants={imageItem}
                  className="absolute w-[580px] h-[356px] rounded-xl overflow-hidden shadow-2xl transform-gpu"
                  style={{ 
                    left: '260%',
                    top: '52%',
                    transform: "rotateX(-10deg) rotateY(18deg) rotateZ(-3deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <img 
                    src={images[2].src} 
                    alt="Gallery 3"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>

                {/* Image 4 - Di antara G dan A */}
                <motion.div
                  variants={imageItem}
                  className="absolute w-[580px] h-[356px] rounded-xl overflow-hidden shadow-2xl transform-gpu"
                  style={{ 
                    left: '210%',
                    top: '15%',
                    transform: "translateY(-50%) rotateX(25deg) rotateY(-20deg) rotateZ(4deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <img 
                    src={images[3].src} 
                    alt="Gallery 4"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>

                {/* Image 5 - Menimpa huruf L atas */}
                <motion.div
                  variants={imageItem}
                  className="absolute w-[580px] h-[356px] rounded-xl overflow-hidden shadow-2xl transform-gpu"
                  style={{ 
                    left: '160%',
                    top: '45%',
                    transform: "translateY(-50%) rotateX(-18deg) rotateY(25deg) rotateZ(-2deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <img 
                    src={images[4].src} 
                    alt="Gallery 5"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>

                {/* Image 6 - Menimpa huruf L bawah */}
                <motion.div
                  variants={imageItem}
                  className="absolute w-[580px] h-[356px] rounded-xl overflow-hidden shadow-2xl transform-gpu"
                  style={{ 
                    left: '90%',
                    top: '25%',
                    transform: "rotateX(12deg) rotateY(-15deg) rotateZ(1deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <img 
                    src={images[5].src} 
                    alt="Gallery 6"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Extended space for horizontal scroll */}
            <div className="w-screen h-screen"></div>
            <div className="w-screen h-screen"></div>
            <div className="w-screen h-screen"></div>
          </div>
        </section>

        {/* Outro section from index.html */}
        <section 
          ref={outroRef}
          className="outro relative w-full h-screen flex justify-center items-center bg-white"
          style={{ 
            position: 'relative', 
            zIndex: 10,
            width: '100vw',
            left: '50%',
            right: '50%',
            marginLeft: '-50vw',
            marginRight: '-50vw'
          }}
        >
          <h1 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4/5 text-4xl font-light text-center text-black">
            Welcome to My Gallery - Explore the creative journey through visual storytelling
          </h1>
        </section>
      </div>
    </div>
  );
};

export default Ac;