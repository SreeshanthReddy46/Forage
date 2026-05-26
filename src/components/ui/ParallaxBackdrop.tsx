"use client";

import { useScroll, useTransform, motion } from "framer-motion";

export default function ParallaxBackdrop() {
  const { scrollYProgress } = useScroll();

  // Moves background grid slower than foreground scroll
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-[0.025]">
      <motion.div style={{ y: gridY }} className="w-full h-[120%] absolute top-0 left-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="parallaxGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          
          {/* Main geometric grid */}
          <rect width="100%" height="100%" fill="url(#parallaxGrid)" />

          {/* Technical blueprint diagrams floating in backdrop */}
          <g stroke="white" strokeWidth="1" fill="none" opacity="0.3">
            {/* Blueprint diagram 1 */}
            <circle cx="20%" cy="15%" r="40" strokeDasharray="4 4" />
            <circle cx="20%" cy="15%" r="15" />
            <line x1="20%" y1="15%" x2="20%" y2="5%" />
            <line x1="20%" y1="15%" x2="30%" y2="15%" />

            {/* Blueprint diagram 2 */}
            <rect x="75%" y="40%" width="80" height="80" strokeDasharray="6 2" rx="4" />
            <circle cx="75%" cy="40%" r="20" />
            <line x1="75%" y1="40%" x2="85%" y2="50%" />

            {/* Blueprint diagram 3 */}
            <path d="M 15%,75% L 25%,65% L 35%,80% L 45%,70%" />
            <circle cx="25%" cy="65%" r="4" fill="white" />
            <circle cx="35%" cy="80%" r="4" fill="white" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
