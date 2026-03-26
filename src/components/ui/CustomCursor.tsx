"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverState, setHoverState] = useState<"default" | "pointer" | "text">("default");
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const computedStyle = window.getComputedStyle(target);
      const tagName = target.tagName.toLowerCase();
      
      const isPointer = 
        computedStyle.cursor === "pointer" ||
        tagName === "button" ||
        tagName === "a" ||
        target.closest("button") || 
        target.closest("a");
        
      const isText = 
        computedStyle.cursor === "text" ||
        tagName === "p" ||
        tagName === "h1" ||
        tagName === "h2" ||
        tagName === "h3" ||
        tagName === "span" ||
        tagName === "li";

      if (isPointer) {
        setHoverState("pointer");
      } else if (isText) {
        setHoverState("text");
      } else {
        setHoverState("default");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  if (!mounted) return null;

  let borderColor = "border-white/30";
  let bgOuter = "bg-transparent";
  let size = 32;

  if (hoverState === "pointer") {
    borderColor = "border-[#ff0033]/80";
    bgOuter = "bg-[#ff0033]/20";
    size = 48;
  } else if (hoverState === "text") {
    borderColor = "border-[#00f2ff]/80";
    bgOuter = "bg-[#00f2ff]/20";
    size = 40;
  }

  return (
    <>
      <motion.div
        className={`fixed top-0 left-0 rounded-full border-[1.5px] ${borderColor} ${bgOuter} pointer-events-none z-[9999] transition-colors duration-300`}
        animate={{
          x: position.x - size / 2,
          y: position.y - size / 2,
          width: size,
          height: size,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white pointer-events-none z-[9999]"
        animate={{
          x: position.x - 3,
          y: position.y - 3,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 800, damping: 35, mass: 0.1 }}
      />
    </>
  );
}
