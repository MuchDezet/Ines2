import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Loader Component
const Loader = () => {
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const size = 300;
    canvas.width = size;
    canvas.height = size;
    
    const particleCount = 40;
    particlesRef.current = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2,
      radius: 75,
      speed: 0.01 + Math.random() * 0.01,
      size: 1.5 + Math.random() * 1.5,
      opacity: 0.3 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2
    }));
    
    let animationId;
    
    const animate = () => {
      ctx.clearRect(0, 0, size, size);
      
      const centerX = size / 2;
      const centerY = size / 2;
      const radius = 65;
      const lineWidth = 2;
      
      progressRef.current += 0.015;
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius + 15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.03)';
      ctx.lineWidth = 1;
      ctx.stroke();
      
      particlesRef.current.forEach(particle => {
        particle.angle += particle.speed;
        const x = centerX + Math.cos(particle.angle + particle.offset) * particle.radius;
        const y = centerY + Math.sin(particle.angle + particle.offset) * particle.radius;
        
        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 0, 0, ${particle.opacity * 0.4})`;
        ctx.fill();
      });
      
      const bgGradient = ctx.createLinearGradient(centerX - radius, centerY - radius, centerX + radius, centerY + radius);
      bgGradient.addColorStop(0, 'rgba(0, 0, 0, 0.04)');
      bgGradient.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = bgGradient;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      
      const progress = (Math.sin(progressRef.current) + 1) / 2;
      const smoothProgress = progress * progress * (3 - 2 * progress);
      
      const gradient = ctx.createLinearGradient(
        centerX, 
        centerY - radius, 
        centerX, 
        centerY + radius
      );
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0.9)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
      
      ctx.beginPath();
      ctx.arc(
        centerX, 
        centerY, 
        radius, 
        -Math.PI / 2, 
        (-Math.PI / 2) + (Math.PI * 2 * smoothProgress)
      );
      ctx.strokeStyle = gradient;
      ctx.lineWidth = lineWidth + 1;
      ctx.lineCap = 'round';
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(
        centerX, 
        centerY, 
        radius - 8, 
        -Math.PI / 2, 
        (-Math.PI / 2) + (Math.PI * 2 * smoothProgress * 0.7)
      );
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';
      ctx.stroke();
      
      const indicatorAngle = (-Math.PI / 2) + (Math.PI * 2 * smoothProgress);
      const indicatorX = centerX + Math.cos(indicatorAngle) * radius;
      const indicatorY = centerY + Math.sin(indicatorAngle) * radius;
      
      ctx.beginPath();
      ctx.arc(indicatorX, indicatorY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#000000';
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(indicatorX, indicatorY, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex flex-col items-center gap-12">
        <div className="relative">
          <canvas ref={canvasRef} className="drop-shadow-sm" />
          
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-black opacity-10"></div>
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-black opacity-10"></div>
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-black opacity-10"></div>
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-black opacity-10"></div>
        </div>
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-black opacity-20"></div>
            <p className="text-sm font-medium text-gray-900 tracking-[0.2em] uppercase">Loading</p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-black opacity-20"></div>
          </div>
          
          <div className="flex gap-1.5">
            {[0, 1, 2].map(i => (
              <div 
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-gray-900"
                style={{ 
                  animation: `bounce 1.4s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
          
          <div className="w-48 h-0.5 bg-gray-100 rounded-full overflow-hidden mt-2">
            <div 
              className="h-full bg-black rounded-full"
              style={{
                animation: 'progress 2s ease-in-out infinite'
              }}
            ></div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes bounce {
          0%, 100% {
            opacity: 0.2;
            transform: translateY(0) scale(1);
          }
          50% {
            opacity: 1;
            transform: translateY(-6px) scale(1.1);
          }
        }
        
        @keyframes progress {
          0% {
            width: 0%;
            opacity: 0;
          }
          50% {
            width: 100%;
            opacity: 1;
          }
          100% {
            width: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// Hero Component
const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const imageRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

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

  // Page reveal curtain variants
  const curtainVariants = {
    initial: { scaleY: 1 },
    exit: { 
      scaleY: 0,
      transition: {
        duration: 1,
        ease: [0.76, 0, 0.24, 1]
      }
    }
  };

  // Variants untuk animasi
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      {/* Page Reveal Loader */}
      <AnimatePresence mode="wait">
        {showLoader && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 0.6, ease: "easeInOut" }
            }}
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Content */}
      <motion.section 
        className="relative w-full min-h-screen flex flex-col items-center justify-start px-6 pt-30"
        initial="hidden"
        animate={showLoader ? "hidden" : "visible"}
        variants={containerVariants}
      >
        {/* Number di pojok kiri atas */}
        <motion.div 
          className="absolute top-20 left-20 text-lg font-semibold"
          variants={itemVariants}
        >
          2004-PRESENT
        </motion.div>

        {/* Title besar dengan font Impact */}
        <motion.h1 
          className="text-[11vw] tracking-tight text-black text-center mb-8 z-2 leading-[0.8]"
          style={{ fontFamily: 'Impact, "Franklin Gothic Bold", "Arial Black", Arial, sans-serif' }}
          variants={itemVariants}
        >
          FULLSTACK<span className="block md:inline text-amber-300">DEVELOPER</span>
        </motion.h1>

        {/* Subtitle kanan */}
        <motion.p 
          className="absolute top-[30%] right-19 text-lg tracking-[0.8em] text-black/70 font-mono uppercase"
          variants={itemVariants}
        >
          Based in Indonesia
        </motion.p>

        {/* Foto + List */}
        <motion.div 
          className="mt-[-6%] flex flex-col md:flex-row items-center gap-6"
          variants={itemVariants}
        >
          {/* Container untuk foto dan persegi */}
          <div className="relative">
            {/* Foto dengan efek hover */}
            <motion.div 
              className="w-[520px] h-[620px] right-5 overflow-hidden relative cursor-none"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              ref={imageRef}
              variants={imageVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Gambar grayscale sebagai base */}
              <img
                src="./img/gann.jpeg"
                alt="profile"
                className="w-full h-full object-cover filter grayscale transition-all duration-300"
              />
              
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
                    src="./img/gann.jpeg"
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </motion.div>

            {/* Persegi di bawah image yang menyatu */}
            <motion.div 
              className="w-[360px] h-[420px] bg-black/5 -ml-20 -mt-85 absolute -z-10"
              variants={itemVariants}
            />
          </div>

          {/* Text List */}
          <motion.div 
            className="text-left space-y-1 font-semibold text-2xl font-mono pr-60 "
            variants={itemVariants}
          >
            <motion.p 
              whileHover={{ x: 10 }} 
              transition={{ duration: 0.2 }}
            >
              AI AGENT DEVELOPER
            </motion.p>
            <motion.p 
              whileHover={{ x: 10 }} 
              transition={{ duration: 0.2 }}
            >
              WEB DESIGN (UX/UI)
            </motion.p>
            <motion.p 
              whileHover={{ x: 10 }} 
              transition={{ duration: 0.2 }}
            >
              WEB DEVELOPMENT
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.section>
    </>
  );
};

export default Hero;