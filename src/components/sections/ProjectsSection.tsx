"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Financial Jargon Translator",
    stack: "GenAI | ML | RAG | NLP",
    description: "Built a GenAI app using IBM watsonx Granite for financial text simplification. Implemented RAG on PDFs and integrated DistilBERT for intent classification.",
    link: "https://github.com/ashrinc/finance_jargon_app"
  },
  {
    id: 2,
    title: "Social Movie Platform",
    stack: "MERN Stack | Agentic AI",
    description: "Developed a MERN stack app with JWT authentication. Built APIs with Agentic AI features for personalized content interaction. Optimized with MongoDB indexing.",
    link: "https://github.com/ashrinc/cineverse"
  },
  {
    id: 3,
    title: "Adaptive AI Gaming Platform",
    stack: "FastAPI | PPO | RL",
    description: "Designed a reinforcement learning system using PPO for dynamic difficulty adjustment. Built robust FastAPI backend and React behavioral monitoring dashboard.",
    link: "https://github.com/ashrinc/Gameplay-With-AI"
  }
];

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(0);
  const scrollTimeout = useRef<number | null>(null);

  const handleWheel = (e: React.WheelEvent) => {
    // Determine if the scroll is primarily horizontal
    const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    
    // Stop propagation for horizontal swipes so we don't accidentally zoom too much while viewing projects
    if (isHorizontal) {
      e.stopPropagation();
    }
    
    if (Math.abs(e.deltaY) > 10 || Math.abs(e.deltaX) > 10) {
      if (!scrollTimeout.current) {
        if (e.deltaY > 0 || e.deltaX > 0) {
          setActiveProject(prev => Math.min(prev + 1, projects.length - 1));
        } else {
          setActiveProject(prev => Math.max(prev - 1, 0));
        }
        
        scrollTimeout.current = window.setTimeout(() => {
          scrollTimeout.current = null;
        }, 500); // 500ms cooldown to prevent aggressive skipping
      }
    }
  };

  return (
    <section className="w-full h-full flex flex-col items-center justify-center bg-transparent px-8">
      <div className="max-w-6xl w-full">
        <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white">
            PROJECT <span className="text-[#ff0033]">ARCHIVE</span>
          </h2>
          <div className="text-[#00f2ff] font-mono text-sm tracking-widest hidden md:flex items-center gap-2">
            <Terminal size={14} /> ACTIVE MODULES: {projects.length}
          </div>
        </div>

        {/* 3D Horizontal Carousel Simulation */}
        <div 
          className="relative w-full h-[400px] flex items-center justify-center perspective-[1000px]"
          onWheel={handleWheel}
        >
          {projects.map((project, index) => {
            let offset = index - activeProject;
            if (offset < -1) offset = -1;
            if (offset > 1) offset = 1;

            const isCenter = offset === 0;

            return (
              <motion.div
                key={project.id}
                className={`absolute w-full max-w-lg cursor-pointer transform-gpu transition-all duration-500 will-change-transform ${
                  isCenter ? "z-30" : "z-10 opacity-40 blur-sm"
                }`}
                animate={{
                  x: `${offset * 105}%`,
                  z: isCenter ? 0 : -200,
                  rotateY: offset * -25,
                  scale: isCenter ? 1 : 0.8,
                }}
                onClick={() => setActiveProject(index)}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset: swipeOffset }) => {
                  const swipe = swipeOffset.x;
                  if (swipe < -50) {
                    setActiveProject(prev => Math.min(prev + 1, projects.length - 1));
                  } else if (swipe > 50) {
                    setActiveProject(prev => Math.max(prev - 1, 0));
                  }
                }}
              >
                {/* System Diagnostic Look */}
                <div className={`group relative border bg-black p-8 overflow-hidden transition-colors duration-500 ${isCenter ? 'border-[#ff0033]/50 shadow-[0_0_30px_rgba(255,0,51,0.1)]' : 'border-white/20 hover:border-[#ff0033]/50'}`}>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff0033] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Red Glow Overlay */}
                  <div className="absolute inset-0 bg-[#ff0033]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <span className="text-[#00f2ff] font-mono text-xs mb-4">P-{project.id.toString().padStart(3, '0')} // STATUS: ONLINE</span>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-xs text-[#ff0033] tracking-widest uppercase mb-6">{project.stack}</p>
                    
                    <p className="text-white/70 font-light text-sm leading-relaxed flex-grow">
                      {project.description}
                    </p>
                    
                    {isCenter && (
                      <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center group/link">
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-sm text-[#00f2ff] flex items-center gap-2 hover:text-[#ff0033] transition-colors relative z-20">
                          VIEW REPOSITORY <ArrowRight size={16} className="group-hover/link:translate-x-2 transition-transform" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Decorative corners */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#ff0033] opacity-0 group-hover:opacity-100" />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#ff0033] opacity-0 group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#ff0033] opacity-0 group-hover:opacity-100" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#ff0033] opacity-0 group-hover:opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center mt-12 gap-8">
          <button 
            onClick={() => setActiveProject(prev => Math.max(prev - 1, 0))}
            disabled={activeProject === 0}
            className="text-white/50 hover:text-[#00f2ff] disabled:opacity-20 transition-colors z-20 cursor-pointer p-2"
          >
            <ChevronLeft size={32} />
          </button>
          
          <div className="flex justify-center gap-4">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveProject(index)}
                className={`w-12 h-1 transition-all duration-300 ${
                  activeProject === index ? "bg-[#ff0033] shadow-[0_0_10px_#ff0033]" : "bg-white/20 hover:bg-[#00f2ff]/50"
                }`}
              />
            ))}
          </div>

          <button 
            onClick={() => setActiveProject(prev => Math.min(prev + 1, projects.length - 1))}
            disabled={activeProject === projects.length - 1}
            className="text-white/50 hover:text-[#00f2ff] disabled:opacity-20 transition-colors z-20 cursor-pointer p-2"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>
    </section>
  );
}
