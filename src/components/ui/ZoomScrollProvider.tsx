"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, useSpring, motion } from "framer-motion";

interface ZoomScrollProviderProps {
  children: React.ReactNode[];
}

export function ZoomScrollProvider({ children }: ZoomScrollProviderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Buttery smooth spring — moderate stiffness + moderate damping = responsive, controlled motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.0001
  });

  const sectionsCount = children.length;

  return (
    <div ref={containerRef} style={{ height: `${sectionsCount * 200}vh` }} className="relative w-full bg-transparent">
      {/* Added 'relative' to the sticky container to ensure correct scroll offset calculations */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center perspective-[1000px] bg-transparent relative">
        {React.Children.map(children, (child, index) => {
          const startEntry = (index - 0.8) / sectionsCount; // Start entering earlier for smoother transition
          const endEntry = index / sectionsCount;
          const startExit = index / sectionsCount;
          const endExit = (index + 0.8) / sectionsCount; // Stay visible slightly longer
          
          const safeInput = [];
          const safeScale = [];
          const safeOpacity = [];
          const safeFilter = []; 
          
          if (index > 0) {
            safeInput.push(startEntry, endEntry);
            safeScale.push(0.3, 1); // Start smaller to feel like "entering" from distance
            safeOpacity.push(0, 1);
            safeFilter.push("blur(15px)", "blur(0px)");
          } else {
            safeInput.push(0);
            safeScale.push(1);
            safeOpacity.push(1);
            safeFilter.push("blur(0px)");
          }
          
          if (index < sectionsCount - 1) {
            safeInput.push(startExit, endExit);
            safeScale.push(1, 4); // Scale out more to "pass through" the viewer
            safeOpacity.push(1, 0);
            safeFilter.push("blur(0px)", "blur(10px)");
          } else {
            safeInput.push(1);
            safeScale.push(1);
            safeOpacity.push(1);
            safeFilter.push("blur(0px)");
          }

          const finalScale = useTransform(smoothProgress, safeInput, safeScale);
          const finalOpacity = useTransform(smoothProgress, safeInput, safeOpacity);
          const finalFilter = useTransform(smoothProgress, safeInput, safeFilter);

          // Pointer events only active when opacity is high enough, ensuring the top-most visible layer catches clicks
          const pointerEvents = useTransform(finalOpacity, (v) => (v > 0.7 ? "auto" : "none"));
          
          // Dynamic Z-Index: ensure the most visible section (highest opacity) is always on top
          // We use a base index plus the opacity to ensure the "current" section wins
          const dynamicZIndex = useTransform(finalOpacity, (v) => Math.floor(v * 100) + 10);

          return (
            <motion.div
              key={index}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center origin-center will-change-transform"
              style={{
                scale: finalScale,
                opacity: finalOpacity,
                filter: finalFilter,
                pointerEvents: pointerEvents as any,
                zIndex: dynamicZIndex
              }}
            >
              <div className="w-full h-full">
                {child}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
