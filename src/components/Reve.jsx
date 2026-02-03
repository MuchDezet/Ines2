import React from "react";
import { ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";

const Reve = () => {
  // Variants untuk animasi container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  // Variants untuk setiap kolom
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section className="w-full py-1 px-6 z-10">
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-sm md:text-base"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        
        {/* Kiri */}
        <motion.div 
          className="flex flex-col space-y-2 text-xl mt-70"
          variants={itemVariants}
        >
          <p className="tracking-widest uppercase text-gray-700 flex items-center gap-1">
            Available for Collaboration 
            <ArrowDownRight size={16} className="inline-block" />
          </p>
          <a
            href="mailto:dzakirafa79@gmail.com"
            className="font-bold underline text-2xl text-black hover:text-gray-600 transition"
          >
            dzakirafa79@gmail.com
          </a>
        </motion.div>

        {/* Tengah */}
        <motion.div 
          className="text-center text-gray-800 font-mono uppercase"
          variants={itemVariants}
        >
          <p>I'M EXPERIENCED WEB AND UX/UI DESIGNER,</p>
          <p>WHO DESIGN MEMORABLE WEB EXPERIENCES FOR</p>
          <p>BRANDS OF ALL SIZES</p>
        </motion.div>

        {/* Kanan */}
        <motion.div 
          className="flex flex-col items-end text-2xl md:text-3xl space-y-2 mt-35"
          variants={itemVariants}
        >
          <p className="tracking-widest uppercase text-gray-700 flex items-center gap-1">
            Recent Work 
            <ArrowDownRight size={16} className="inline-block" />
          </p>
          <h2 className="font-bold text-2xl md:text-5xl uppercase text-black/90"
          style={{ fontFamily: 'Impact' }}>
            Dezet Projects
          </h2>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Reve;