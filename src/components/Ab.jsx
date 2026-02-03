import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Ab = () => {
  const text = "ABOUT ME".split("");
  const { scrollYProgress } = useScroll();
  
  // Efek parallax untuk background
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: 0.1, 
        delayChildren: 0.04 * i 
      },
    }),
  };

  const letter = {
    hidden: { opacity: 0, y: -100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  return (
    <section className="w-full bg-gray-50 flex items-center justify-center py-24 relative overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-b from-gray-50 to-gray-100"
      />
      <motion.h1
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        className="flex text-[19vw] md:text-[16vw] font-extrabold uppercase tracking-tight  mb-[-20vh] text-black relative z-10"
        style={{ fontFamily: 'Impact' }}
      >
        {text.map((char, i) => (
          <motion.span key={i} variants={letter}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h1>
    </section>
  );
};

export default Ab;