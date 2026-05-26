"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function InteractiveAurora() {
  const [mounted, setMounted] = useState(false);

  // Motion values for tracking cursor position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Tuned spring configuration to create a dreamy, sluggish fluid lag
  const springConfig = { damping: 50, stiffness: 60, mass: 1.5 };
  const auroraX = useSpring(mouseX, springConfig);
  const auroraY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setMounted(true);

    // Initial position in the center
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-[2]">
      {/* Faint White Ethereal Aurora Blob */}
      <motion.div
        className="absolute w-[45vw] h-[45vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.015)_0%,rgba(0,0,0,0)_70%)] blur-[100px] will-change-transform"
        style={{
          x: auroraX,
          y: auroraY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Overlapping Faint Slate-Gray Ethereal Aurora Blob */}
      <motion.div
        className="absolute w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.015)_0%,rgba(0,0,0,0)_70%)] blur-[120px] will-change-transform"
        style={{
          x: auroraX,
          y: auroraY,
          translateX: "-35%",
          translateY: "-45%",
        }}
      />
    </div>
  );
}
