"use client";

import { motion } from "framer-motion";
import { Terminal, Database, Cloud, Code, Wrench, BrainCircuit, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { HeroParticleField } from "@/components/ui/HeroParticleField";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: <BrainCircuit className="text-[#00f2ff]" size={36} />,
    accent: "#00f2ff",
    skills: [
      { name: "RAG", level: 90 },
      { name: "LLMs (watsonx Granite)", level: 85 },
      { name: "NLP", level: 88 },
      { name: "DistilBERT", level: 80 },
      { name: "Scikit-learn", level: 92 },
      { name: "Pandas", level: 95 },
      { name: "NumPy", level: 95 },
      { name: "FAISS", level: 75 },
    ]
  },
  {
    title: "Programming",
    icon: <Code className="text-[#ff0033]" size={36} />,
    accent: "#ff0033",
    skills: [
      { name: "Python", level: 95 },
      { name: "Java", level: 80 },
      { name: "SQL", level: 85 },
    ]
  },
  {
    title: "Web Development",
    icon: <Terminal className="text-[#00f2ff]" size={36} />,
    accent: "#00f2ff",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 85 },
      { name: "React.js", level: 90 },
      { name: "FastAPI", level: 82 },
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL", level: 78 },
      { name: "RESTful APIs", level: 90 },
      { name: "ORM", level: 75 },
    ]
  },
  {
    title: "DevOps & Cloud",
    icon: <Cloud className="text-[#ff0033]" size={36} />,
    accent: "#ff0033",
    skills: [
      { name: "AWS EC2", level: 80 },
      { name: "S3", level: 82 },
      { name: "Lambda", level: 75 },
      { name: "IAM", level: 78 },
      { name: "GitHub Actions", level: 85 },
      { name: "CI/CD", level: 80 },
    ]
  },
  {
    title: "Tools & Frameworks",
    icon: <Wrench className="text-[#00f2ff]" size={36} />,
    accent: "#00f2ff",
    skills: [
      { name: "Git/GitHub", level: 92 },
      { name: "Hugging Face", level: 85 },
      { name: "Vercel", level: 88 },
      { name: "Render", level: 80 },
      { name: "Streamlit", level: 82 },
      { name: "Selenium", level: 75 },
      { name: "Jupyter", level: 90 },
    ]
  },
  {
    title: "Core CS",
    icon: <Database className="text-[#ff0033]" size={36} />,
    accent: "#ff0033",
    skills: [
      { name: "Data Structures", level: 90 },
      { name: "Algorithms", level: 88 },
      { name: "OOPs", level: 92 },
      { name: "DBMS", level: 85 },
      { name: "Operating Systems", level: 80 },
      { name: "Computer Networks", level: 78 },
    ]
  }
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#00f2ff] selection:text-black overflow-x-hidden pt-24 pb-16 px-4 md:px-8 relative">
      {/* Global background particles for skills page */}
      <div className="fixed inset-0 z-0 opacity-30">
        <HeroParticleField />
      </div>
      
      {/* Background Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none z-[1]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-white/10 pb-8">
          <div>
            <Link href="/" className="group inline-flex items-center gap-2 text-[#ff0033] hover:text-[#00f2ff] transition-colors uppercase tracking-widest text-sm font-mono mb-6">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              RETURN TO MAIN SEQUENCE
            </Link>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white uppercase tracking-tighter">
              Skills <span className="text-[#00f2ff]">Matrix</span>
            </h1>
          </div>
          <div className="text-[#00f2ff] font-mono text-xs md:text-sm tracking-widest mt-4 md:mt-0">
            SYSTEM.OVERRIDE // {skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0)} MODULES LOADED
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative border border-white/10 bg-[#050505]/80 backdrop-blur-sm p-8 hover:border-opacity-60 transition-all duration-500 overflow-hidden"
              style={{ 
                borderColor: `${category.accent}20`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${category.accent}60`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${category.accent}20`;
              }}
            >
              {/* Animated top border */}
              <div 
                className="absolute top-0 left-0 w-full h-[2px] opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(to right, transparent, ${category.accent}, transparent)` }}
              />
              
              {/* Glow Overlay */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at center, ${category.accent}08 0%, transparent 70%)` }}
              />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div 
                    className="w-14 h-14 border flex items-center justify-center transition-all duration-500"
                    style={{ 
                      borderColor: `${category.accent}30`,
                      background: `${category.accent}08`,
                    }}
                  >
                    {category.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white tracking-wide group-hover:text-white transition-colors">{category.title}</h2>
                    <p className="text-white/30 text-xs font-mono mt-1">{category.skills.length} modules</p>
                  </div>
                </div>
                
                {/* Skills with proficiency bars */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.div 
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 + skillIdx * 0.04 }}
                    >
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-white/80 font-medium">{skill.name}</span>
                        <span className="text-xs font-mono" style={{ color: `${category.accent}90` }}>{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 overflow-hidden">
                        <motion.div 
                          className="h-full"
                          style={{ 
                            background: `linear-gradient(to right, ${category.accent}60, ${category.accent})`,
                            boxShadow: `0 0 8px ${category.accent}40`,
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: idx * 0.1 + skillIdx * 0.05, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l opacity-0 group-hover:opacity-60 transition-opacity" style={{ borderColor: category.accent }} />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r opacity-0 group-hover:opacity-60 transition-opacity" style={{ borderColor: category.accent }} />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l opacity-0 group-hover:opacity-60 transition-opacity" style={{ borderColor: category.accent }} />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r opacity-0 group-hover:opacity-60 transition-opacity" style={{ borderColor: category.accent }} />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
