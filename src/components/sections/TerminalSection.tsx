"use client";

import { motion } from "framer-motion";
import { Terminal as TerminalIcon, GraduationCap, Award, ExternalLink, ArrowRight } from "lucide-react";

export function TerminalSection() {
  return (
    <section className="w-full h-full flex flex-col items-center justify-center px-4">
      <div className="mb-8 text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tighter mix-blend-difference mb-2">
          CORE <span className="text-[#00f2ff]">ARCHIVES</span>
        </h2>
        <p className="text-[#ff0033] font-mono tracking-widest text-sm uppercase">Accessing system memory</p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Education Card — Hero Style */}
        <motion.div 
          className="group relative col-span-1 border border-[#00f2ff]/30 bg-[#050505]/90 backdrop-blur-xl p-8 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated top border */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00f2ff] to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
          
          {/* Glow overlay */}
          <div className="absolute inset-0 bg-[#00f2ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap size={28} className="text-[#00f2ff]" />
              <h3 className="text-xl font-bold text-[#00f2ff] uppercase tracking-widest">Education</h3>
            </div>
            
            <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-[#00f2ff] transition-colors">
              Vellore Institute of Technology
            </h4>
            <p className="text-white/60 text-sm mb-6">B.Tech in Computer Science &amp; Engineering</p>
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-3xl font-bold text-[#00f2ff] font-mono">8.47</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">CGPA / 10</p>
              </div>
              <div className="border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-3xl font-bold text-[#ff0033] font-mono">2026</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Graduation</p>
              </div>
              <div className="border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-3xl font-bold text-white font-mono">CSE</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Branch</p>
              </div>
            </div>
            
            <p className="text-white/50 text-xs font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00f2ff] animate-pulse" />
              Sep 2022 — Jun 2026 · Vellore, India
            </p>
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00f2ff]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00f2ff]" />
        </motion.div>

        {/* Right Column: Skills CTA + Certifications */}
        <div className="flex flex-col gap-6">
          
          {/* Skills Matrix CTA */}
          <motion.a 
            href="/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between border border-[#ff0033]/40 bg-[#050505]/90 backdrop-blur-xl p-8 overflow-hidden hover:border-[#ff0033] transition-colors duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Animated top border */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff0033] to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
            
            {/* Red glow */}
            <div className="absolute inset-0 bg-[#ff0033]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <TerminalIcon size={18} className="text-[#ff0033]" />
                <span className="text-[#ff0033] font-mono text-xs uppercase tracking-widest">./access_skills_matrix.sh</span>
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#ff0033] transition-colors">
                Skills Matrix
              </h3>
              <p className="text-white/40 text-sm mt-1">Full technology stack overview</p>
            </div>
            
            <ArrowRight size={24} className="text-[#ff0033] relative z-10 group-hover:translate-x-2 transition-transform" />
            
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#ff0033] opacity-60" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#ff0033] opacity-60" />
          </motion.a>

          {/* Certifications */}
          <motion.div 
            className="group relative border border-white/10 bg-[#050505]/90 backdrop-blur-xl p-8 overflow-hidden flex-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Award size={24} className="text-[#ff0033]" />
                <h3 className="text-lg font-bold text-white uppercase tracking-widest">Certifications</h3>
              </div>
              
              <div className="space-y-4">
                <a 
                  href="https://drive.google.com/file/d/1vkPfX3WI1_C31zwNn6739db9grsJdheX/view" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group/cert flex items-start gap-4 p-4 border border-white/10 bg-white/5 hover:border-[#00f2ff]/40 hover:bg-[#00f2ff]/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 border border-[#00f2ff]/30 bg-[#00f2ff]/10 flex items-center justify-center shrink-0">
                    <Award size={18} className="text-[#00f2ff]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm group-hover/cert:text-[#00f2ff] transition-colors">Generative AI using IBM watsonx</p>
                    <p className="text-white/40 text-xs mt-1 font-mono">IBM · Verified</p>
                  </div>
                  <ExternalLink size={14} className="text-white/30 group-hover/cert:text-[#00f2ff] transition-colors shrink-0 mt-1" />
                </a>

                <a 
                  href="https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_ExQjJuq3cTb4dnc6f_1770704600671_completion_certificate.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group/cert flex items-start gap-4 p-4 border border-white/10 bg-white/5 hover:border-[#ff0033]/40 hover:bg-[#ff0033]/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 border border-[#ff0033]/30 bg-[#ff0033]/10 flex items-center justify-center shrink-0">
                    <Award size={18} className="text-[#ff0033]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm group-hover/cert:text-[#ff0033] transition-colors">Software Engineering Job Simulation</p>
                    <p className="text-white/40 text-xs mt-1 font-mono">JPMorgan Chase · Forage</p>
                  </div>
                  <ExternalLink size={14} className="text-white/30 group-hover/cert:text-[#ff0033] transition-colors shrink-0 mt-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
