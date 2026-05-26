"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, motion } from "framer-motion";

// Shared glyph set used for scramble animations
const GLYPHS = "01[]▲◆⚡*x+/@#%=?&";

// Scrambles a word on hover without affecting external state
function ScrambleWord({ word, className }: { word: string; className?: string }) {
  const [displayText, setDisplayText] = useState(word);
  const isScrambling = useRef(false);

  // Sync display with prop updates, but ignore if currently mid-scramble
  useEffect(() => {
    if (!isScrambling.current) {
      setDisplayText(word);
    }
  }, [word]);

  const triggerScramble = () => {
    if (isScrambling.current) return;
    isScrambling.current = true;
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(
        word
          .split("")
          .map((char, index) => {
            if (" ,./©-".includes(char)) return char;
            if (index < iterations) return word[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (iterations >= word.length) {
        clearInterval(interval);
        isScrambling.current = false;
        setDisplayText(word);
      }
      iterations += 0.5;
    }, 25);
  };

  return (
    <span
      onMouseEnter={triggerScramble}
      className={`cursor-default select-none inline-block ${className ?? ""}`}
    >
      {displayText}
    </span>
  );
}

// Big brand title: scroll drives text, hover drives glyph scramble (no conflict)
function BrandTitle({ scrollText }: { scrollText: string }) {
  const [display, setDisplay] = useState(scrollText);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scramblingRef = useRef(false);

  // Mirror scroll-driven text whenever we're not mid-scramble
  useEffect(() => {
    if (!scramblingRef.current) setDisplay(scrollText);
  }, [scrollText]);

  const triggerScramble = () => {
    if (scramblingRef.current) return;
    const target = scrollText; // snapshot at hover time
    scramblingRef.current = true;
    let iterations = 0;

    intervalRef.current = setInterval(() => {
      setDisplay(
        target
          .split("")
          .map((char, i) => {
            if (" ,./©-".includes(char)) return char;
            if (i < iterations) return target[i];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (iterations >= target.length) {
        clearInterval(intervalRef.current!);
        scramblingRef.current = false;
        setDisplay(target);
      }
      iterations += 0.5;
    }, 30);
  };

  const stopScramble = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    scramblingRef.current = false;
    setDisplay(scrollText);
  };

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  return (
    <h2
      onMouseEnter={triggerScramble}
      onMouseLeave={stopScramble}
      className="text-[17vw] font-black text-center text-white tracking-tighter leading-none font-sans lowercase selection:bg-transparent cursor-default select-none"
    >
      {display}
    </h2>
  );
}

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const [scrollText, setScrollText] = useState("300000");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    const target = "forage";
    const startVal = "300000";

    return scrollYProgress.on("change", (latest) => {
      if (latest < 0.15) {
        setScrollText(startVal);
      } else if (latest > 0.85) {
        setScrollText(target);
      } else {
        const ratio = (latest - 0.15) / 0.7;
        let result = "";
        for (let i = 0; i < target.length; i++) {
          result += i / target.length < ratio
            ? target[i]
            : startVal[i] ?? Math.floor(Math.random() * 10).toString();
        }
        setScrollText(result);
      }
    });
  }, [scrollYProgress]);

  return (
    <footer
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-[#000000] pt-24 pb-12 overflow-hidden border-t border-white/5 flex flex-col items-center select-none"
    >
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-1000 opacity-60 z-0"
          style={{
            background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.08), rgba(168, 85, 247, 0.05), transparent 60%)`,
          }}
        />
      )}

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[150px] bg-gradient-to-t from-indigo-500/5 via-purple-500/2 to-transparent blur-[80px] pointer-events-none z-0" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[100vw] px-4 md:px-8 text-center flex items-center justify-center mb-16 md:mb-24 z-10"
      >
        <BrandTitle scrollText={scrollText} />
      </motion.div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5 text-zinc-500 text-[10px] font-bold tracking-widest uppercase z-10 relative">
        <div>
          <ScrambleWord word="FORAGE CREATIVE STUDIO © 2026" />
        </div>

        <div className="flex items-center gap-6">
          {[
            { name: "Twitter", href: "https://twitter.com" },
            { name: "Dribbble", href: "https://dribbble.com" },
            { name: "Github", href: "https://github.com" },
          ].map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors relative group py-1"
            >
              <ScrambleWord word={social.name} />
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer relative group py-1"
        >
          <ScrambleWord word="Back to Top" />
          <span className="absolute bottom-0 right-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
        </button>
      </div>
    </footer>
  );
}
