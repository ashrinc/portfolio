"use client";

import { motion } from "framer-motion";

export function ExperienceSection() {
  return (
    <section className="w-full h-full flex flex-col items-center justify-center bg-transparent px-8">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-12">
          OPERATIONAL <span className="text-[#00f2ff]">HISTORY</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div className="space-y-8">
            <h3 className="text-xl md:text-2xl text-[#ff0033] tracking-widest uppercase border-b border-[#ff0033]/30 pb-4">
              Work Experience
            </h3>
            
            <motion.div 
              className="group border border-white/10 bg-black/50 backdrop-blur-md p-6 hover:border-[#00f2ff]/50 transition-colors"
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white group-hover:text-[#00f2ff] transition-colors">Machine Learning Intern</h4>
                  <p className="text-sm text-white/60">Shell & Edunet Foundation (AICTE)</p>
                </div>
                <span className="text-xs bg-white/10 px-3 py-1 text-white/80 uppercase font-mono tracking-widest">Jun 2025 - Jul 2025</span>
              </div>
              <ul className="space-y-2 text-white/70 font-light text-sm list-disc pl-4">
                <li>Built an end-to-end ML pipeline for greenhouse gas prediction using industrial datasets.</li>
                <li>Improved model performance through efficient preprocessing and feature engineering.</li>
                <li>Visualized results using Matplotlib for model evaluation.</li>
              </ul>
            </motion.div>

            <motion.div 
              className="group border border-white/10 bg-black/50 backdrop-blur-md p-6 hover:border-[#00f2ff]/50 transition-colors"
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white group-hover:text-[#00f2ff] transition-colors">AI/ML Intern</h4>
                  <p className="text-sm text-white/60">ByteHearts</p>
                </div>
              </div>
              <ul className="space-y-2 text-white/70 font-light text-sm list-disc pl-4">
                <li>Developing the ByteThrills application, integrating AI/ML models for personalized experiences.</li>
                <li>Improving model accuracy and deployment workflows.</li>
              </ul>
            </motion.div>
          </div>

          {/* Open Source */}
          <div className="space-y-8">
            <h3 className="text-xl md:text-2xl text-[#00f2ff] tracking-widest uppercase border-b border-[#00f2ff]/30 pb-4">
              Open Source Contributions
            </h3>
            
            <motion.div 
              className="group border border-white/10 bg-black/50 backdrop-blur-md p-6 hover:border-[#ff0033]/50 transition-colors"
              whileHover={{ y: -5 }}
            >
              <h4 className="text-xl font-bold text-white group-hover:text-[#ff0033] transition-colors mb-2">RADIS Library</h4>
              <p className="text-white/70 font-light text-sm leading-relaxed">
                Authored and successfully merged a patch to ensure Python warnings API compliance. Refactored DeprecationWarning logic and improved <code className="text-[#ff0033] bg-[#ff0033]/10 px-1 py-0.5 rounded">kwargs</code> handling to stabilize developer diagnostics.
              </p>
            </motion.div>

            <motion.div 
              className="group border border-white/10 bg-black/50 backdrop-blur-md p-6 hover:border-[#ff0033]/50 transition-colors"
              whileHover={{ y: -5 }}
            >
              <h4 className="text-xl font-bold text-white group-hover:text-[#ff0033] transition-colors mb-2">Pedestrian Detection System</h4>
              <p className="text-white/70 font-light text-sm leading-relaxed">
                Resolved critical sliding window logic bugs affecting detection correctness. Migrated legacy codebase to Python 3 and optimized visualization pipelines for real-time inference.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
