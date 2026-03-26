"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Code, Network, Terminal } from "lucide-react";

export function ContactSection() {
  return (
    <section className="w-full h-full flex flex-col items-center justify-center px-4 bg-transparent relative">
      <div className="w-full max-w-4xl border border-[#ff0033]/30 bg-[#050505]/90 backdrop-blur-md p-8 md:p-12 shadow-[0_0_50px_rgba(255,0,51,0.05)] relative overflow-hidden group">
        
        {/* Animated grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <Terminal size={32} className="text-[#ff0033] mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
            INITIATE <span className="text-[#ff0033]">CONTACT</span>
          </h2>
          <p className="text-[#00f2ff] font-mono tracking-widest text-sm uppercase mb-12">
            Secure Communications Channel Open
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
            <a href="mailto:ashrithadc@gmail.com" className="group/link flex flex-col items-center justify-center p-6 border border-white/10 hover:border-[#00f2ff]/50 bg-white/5 hover:bg-[#00f2ff]/5 transition-all">
              <Mail className="text-white group-hover/link:text-[#00f2ff] mb-4 transition-colors" size={24} />
              <span className="text-white font-mono text-sm tracking-wider">ashrithadc@gmail.com</span>
            </a>
            
            <a href="tel:+919346741141" className="group/link flex flex-col items-center justify-center p-6 border border-white/10 hover:border-[#ff0033]/50 bg-white/5 hover:bg-[#ff0033]/5 transition-all">
              <Phone className="text-white group-hover/link:text-[#ff0033] mb-4 transition-colors" size={24} />
              <span className="text-white font-mono text-sm tracking-wider">+91 93467 41141</span>
            </a>
            
            <a href="https://github.com/ashrinc" target="_blank" rel="noopener noreferrer" className="group/link flex flex-col items-center justify-center p-6 border border-white/10 hover:border-white/50 bg-white/5 hover:bg-white/10 transition-all">
              <Code className="text-white group-hover/link:text-white mb-4 transition-colors" size={24} />
              <span className="text-white font-mono text-sm tracking-widest uppercase">GitHub Profile</span>
            </a>
            
            <a href="https://www.linkedin.com/in/divyaashritha-c-9738b3362/" target="_blank" rel="noopener noreferrer" className="group/link flex flex-col items-center justify-center p-6 border border-white/10 hover:border-[#00f2ff]/50 bg-white/5 hover:bg-[#00f2ff]/5 transition-all">
              <Network className="text-white group-hover/link:text-[#00f2ff] mb-4 transition-colors" size={24} />
              <span className="text-white font-mono text-sm tracking-widest uppercase">LinkedIn Network</span>
            </a>
          </div>
        </div>

        {/* Decorative corner borders */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00f2ff] opacity-50" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00f2ff] opacity-50" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#ff0033] opacity-50" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#ff0033] opacity-50" />
      </div>
    </section>
  );
}
