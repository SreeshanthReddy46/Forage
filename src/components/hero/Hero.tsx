"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Compass, Play, Sparkles } from "lucide-react";
import ParticlesBackground from "../ui/ParticlesBackground";
import LiquidButton from "../ui/LiquidButton";

function ScrambleWord({ word }: { word: string }) {
  const [displayText, setDisplayText] = useState(word);
  const [isScrambling, setIsScrambling] = useState(false);
  const glyphs = "01[]▲◆⚡*x+/@#%=?&";

  const triggerScramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(
        word
          .split("")
          .map((char, index) => {
            if (char === " " || char === "," || char === "." || char === "!") return char;
            if (index < iterations) return word[index];
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("")
      );

      if (iterations >= word.length) {
        clearInterval(interval);
        setIsScrambling(false);
      }
      iterations += 0.5;
    }, 25);
  };

  useEffect(() => {
    triggerScramble();
  }, [word]);

  return (
    <span
      onMouseEnter={triggerScramble}
      className="cursor-default select-none hover:text-zinc-200 transition-colors duration-300 inline-block"
    >
      {displayText}
    </span>
  );
}

function ScrambleLine({ line }: { line: string }) {
  const words = line.split(" ");
  return (
    <span className="block">
      {words.map((word, i) => (
        <span key={i} className="inline-block">
          <ScrambleWord word={word} />
          {i < words.length - 1 && <span className="inline-block w-[0.22em] select-none">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export default function Hero({ loaded = true }: { loaded?: boolean }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#000000] pt-28 pb-32"
    >
      {/* High-performance canvas particles background */}
      <ParticlesBackground />

      {/* Nebula Aurora & Grid overlay showcasing entrance animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
        className="absolute inset-0 pointer-events-none w-full h-full"
      >
        {/* Nebula Aurora ambient light effects */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-slate-100/5 blur-[130px] animate-aurora pointer-events-none z-[1]" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[45vw] h-[45vw] rounded-full bg-slate-200/5 blur-[140px] animate-aurora pointer-events-none z-[1]" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-[2]" />
      </motion.div>

      {/* 3D Lens Camera Pullback & Focus Reveal container */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
        animate={loaded ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { opacity: 0, scale: 1.05, filter: "blur(10px)" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="relative max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center justify-center z-10 pt-10"
      >
        {/* Ethereal Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/5 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-slate-400 animate-spin" style={{ animationDuration: '4s' }} />
          <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            AETHER CREATIVE LAB 2026
          </span>
        </motion.div>

        {/* Massive Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[0.95] max-w-5xl mb-8">
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="block text-white"
          >
            <ScrambleLine line="WE DESIGN" />
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="block text-white/95 py-2"
          >
            <ScrambleLine line="DIGITAL HEAVEN." />
          </motion.span>
        </h1>

        {/* Subtitle description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl font-light tracking-wide mb-12 leading-relaxed"
        >
          A premium digital studio archiving absolute masterpieces and engineering visual awe.
        </motion.p>

        {/* Magnetic Interactive CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <LiquidButton href="#showcase">
            <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
            Explore Showcase
          </LiquidButton>
          <LiquidButton href="#estimator">
            <Play className="w-3.5 h-3.5 group-hover:scale-125 transition-transform duration-300" />
            Estimate Build
          </LiquidButton>
        </motion.div>
      </motion.div>

      {/* Down arrow scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 cursor-pointer select-none"
        onClick={() => {
          document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
          SCROLL TO ENTER
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-slate-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
