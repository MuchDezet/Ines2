import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hi from "./Hi";
import About from "./About";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ScrollRevealApp = () => {
  const containerRef = useRef(null);
  const hiRef = useRef(null);
  const aboutRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const hiSection = hiRef.current;
    const aboutSection = aboutRef.current;
    const curtainContainer = curtainRef.current;

    if (!container || !hiSection || !aboutSection || !curtainContainer) return;

    // Reset ScrollTrigger
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    
    // INITIAL STATES
    gsap.set(hiSection, {
      opacity: 1,
      visibility: "visible",
      y: 0,
      scale: 1
    });

    gsap.set(aboutSection, { 
      opacity: 0,
      visibility: "hidden",
      y: 0
    });

    gsap.set(".about-title, .about-image, .about-text", {
      opacity: 0,
      y: 50
    });

    // Curtain starts invisible
    gsap.set(".curtain-rect", {
      scaleY: 0,
      transformOrigin: "center bottom"
    });

    // Main curtain animation - PINNED so page doesn't scroll during animation
    const curtainTl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=200%", // Long scroll distance for smooth animation
        scrub: 2, // Slower scrub for better control
        pin: true, // PIN the entire viewport
        pinSpacing: true, // Allow natural spacing
        anticipatePin: 1,
        refreshPriority: -1,
        onStart: () => {
          console.log("Curtain animation started - viewport pinned");
        },
        onComplete: () => {
          console.log("Animation complete - viewport unpinned");
        },
        onReverseComplete: () => {
          // When scrolling back to the top, ensure Hi section is visible
          gsap.set(hiSection, {
            opacity: 1,
            visibility: "visible"
          });
          gsap.set(aboutSection, {
            opacity: 0,
            visibility: "hidden"
          });
          gsap.set(".about-title, .about-image, .about-text", {
            opacity: 0
          });
        }
      }
    });

    // Animation sequence
    // Phase 1: Curtain rises (0-40%)
    curtainTl.to(".curtain-rect-center", {
      scaleY: 1,
      duration: 3,
      ease: "power2.inOut"
    }, 0)
    
    .to(".curtain-rect-left", {
      scaleY: 1,
      duration: 2.5,
      stagger: {
        amount: 1,
        from: "end"
      },
      ease: "power2.inOut"
    }, 0.5)
    
    .to(".curtain-rect-right", {
      scaleY: 1,
      duration: 2.5,
      stagger: {
        amount: 1,
        from: "start"
      },
      ease: "power2.inOut"
    }, 0.5)

    // Phase 2: Content switch (40-50%)
    .to(hiSection, {
      opacity: 0,
      visibility: "hidden",
      duration: 0.5,
      ease: "power2.out"
    }, 4)
    
    .to(aboutSection, {
      opacity: 1,
      visibility: "visible",
      duration: 0.5,
      ease: "power2.out"
    }, 4.2)

    // Phase 3: Curtain lowers (50-80%)  
    .to(".curtain-rect", {
      scaleY: 0,
      transformOrigin: "center top",
      duration: 2.5,
      stagger: {
        amount: 1.2,
        from: "center"
      },
      ease: "power2.inOut"
    }, 5)

    // Phase 4: About content appears (80-100%)
    .to(".about-title", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "back.out(1.7)"
    }, 7)
    
    .to(".about-image", {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      stagger: 0.3,
      ease: "back.out(1.7)"
    }, 7.3)
    
    .to(".about-text", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out"
    }, 7.6);

    // Gentle parallax for Hi section before animation starts
    ScrollTrigger.create({
      trigger: hiSection,
      start: "top top",
      end: "bottom+=100px top",
      scrub: true,
      onUpdate: (self) => {
        if (self.progress < 1) {
          gsap.to(hiSection, {
            y: self.progress * -20,
            duration: 0.1,
            ease: "none"
          });
        }
      }
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Generate rectangles for curtain effect
  const generateCurtainRects = () => {
    const rects = [];
    const rectWidth = 50; // Smaller for smoother effect
    const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
    const totalRects = Math.ceil(screenWidth / rectWidth) + 8; // Extra rects for coverage
    const centerIndex = Math.floor(totalRects / 2);

    for (let i = 0; i < totalRects; i++) {
      let className = "curtain-rect ";
      if (i === centerIndex) {
        className += "curtain-rect-center";
      } else if (i < centerIndex) {
        className += "curtain-rect-left";
      } else {
        className += "curtain-rect-right";
      }

      rects.push(
        <div
          key={i}
          className={className}
          style={{
            position: 'absolute',
            left: `${(i - 4) * rectWidth}px`, // Offset for extra coverage
            top: 0,
            width: `${rectWidth}px`,
            height: '100vh',
            backgroundColor: '#000000', // Pure black
            willChange: 'transform',
            backfaceVisibility: 'hidden'
          }}
        />
      );
    }
    return rects;
  };

  return (
    <div className="bg-black">
      {/* Container that will be pinned during animation */}
      <div ref={containerRef} className="relative h-screen">
        {/* Hi Section - Always visible initially */}
        <div ref={hiRef} className="absolute inset-0 z-10 h-full w-full">
          <Hi />
        </div>
        
        {/* About Section - Hidden initially, shown during animation */}
        <div ref={aboutRef} className="absolute inset-0 z-20 h-full w-full">
          <About />
        </div>

        {/* Curtain Animation Container - Highest z-index */}
        <div ref={curtainRef} className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
          {generateCurtainRects()}
        </div>
      </div>
      
    </div>
  );
};

export default ScrollRevealApp;