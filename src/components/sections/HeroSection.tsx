"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-transparent">
      {/* Particle field removed from here to be global in page.tsx */}
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none w-full">
        {/* The headline with Playfair Display (font-serif) */}
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-[9rem] font-bold font-serif text-white tracking-tighter mix-blend-difference"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          DIVYAASHRITHA.C
        </motion.h1>
        
        {/* Sub-headline */}
        <motion.p 
          className="mt-6 text-sm md:text-xl font-light tracking-[0.3em] uppercase overflow-hidden mix-blend-difference"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <span className="text-[#00f2ff]">Machine Learning Engineer</span>
          <span className="mx-4 text-[#ff0033] opacity-60">|</span>
          <span className="text-white">Full Stack Developer</span>
          <span className="mx-4 text-[#ff0033] opacity-60">|</span>
          <span className="text-[#00f2ff]">GenAI Developer</span>
        </motion.p>
      </div>

      {/* Scroll indicator overlay */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-white pointer-events-none mix-blend-difference"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Initialize Sequence</span>
        <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/3 bg-[#ff0033]"
            animate={{ top: ["-33%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
