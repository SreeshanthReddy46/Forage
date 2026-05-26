"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface LiquidButtonProps {
  children: React.ReactNode;
  href: string;
  className?: string;
}

export default function LiquidButton({ children, href, className = "" }: LiquidButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse coordinate springs relative to button center
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15, mass: 0.2 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Express coordinates relative to center (-0.5 to 0.5)
    const relX = (e.clientX - rect.left - width / 2) / (width / 2);
    const relY = (e.clientY - rect.top - height / 2) / (height / 2);
    
    // Stretch background path up to 45px elastically
    mouseX.set(relX * 45);
    mouseY.set(relY * 20);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden inline-flex items-center justify-center py-4 px-8 rounded-full border border-white/10 text-white font-bold tracking-wider text-sm uppercase transition-all duration-500 hover:border-white/20 select-none shadow-[0_4px_30px_rgba(0,0,0,0.5)] active:scale-98 ${className}`}
    >
      {/* Liquid Mercury SVG Background Portal */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg className="w-full h-full filter url(#liquidGoo)" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <filter id="liquidGoo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo" />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
          
          {/* Base Background Fill */}
          <rect width="100" height="100" fill="rgba(255, 255, 255, 0.03)" />
          
          {/* Elastic Liquid Mercury Orb */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            style={{ x, y }}
            fill="white"
            animate={{
              scale: isHovered ? 1.05 : 0,
              opacity: isHovered ? 0.95 : 0,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          />
        </svg>
      </div>

      {/* Button Text and Icon - Shifts color dynamically when hovered! */}
      <span className="relative z-10 flex items-center gap-2 group-hover:text-[#020205] transition-colors duration-300">
        {children}
      </span>
    </a>
  );
}
