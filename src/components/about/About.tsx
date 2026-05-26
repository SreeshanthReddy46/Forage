"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Compass, CheckCircle2, Milestone, Sparkles } from "lucide-react";

interface WIPRoadmap {
  phase: string;
  name: string;
  status: string;
  color: string;
}

function GlyphScrambleWord({ word }: { word: string }) {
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
            if (char === " " || char === "," || char === ".") return char;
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
    }, 30);
  };

  useEffect(() => {
    triggerScramble();
  }, []);

  return (
    <span
      onMouseEnter={triggerScramble}
      className="cursor-default hover:text-zinc-200 transition-colors duration-300 select-none inline-block mr-[0.25em]"
    >
      {displayText}
    </span>
  );
}

function ConceptWord({ word, type }: { word: string; type: "alive" | "intelligent" | "unforgettable" }) {
  const [displayText, setDisplayText] = useState(word);
  const [isScrambling, setIsScrambling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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
            if (char === " " || char === "," || char === ".") return char;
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
    }, 30);
  };

  useEffect(() => {
    triggerScramble();
  }, []);

  const renderSymbol = () => {
    switch (type) {
      case "alive":
        return (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? -45 : 10, scale: isHovered ? 1 : 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 bg-slate-900 border border-emerald-500/30 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.2)] pointer-events-none z-20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="text-[9px] font-mono text-emerald-400 font-bold tracking-wider select-none flex items-center gap-1">
              LIVE
              <svg className="w-8 h-3 text-emerald-400" viewBox="0 0 30 10">
                <path d="M0,5 L8,5 L10,1 L13,9 L15,5 L30,5" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </span>
          </motion.div>
        );
      case "intelligent":
        return (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? -45 : 10, scale: isHovered ? 1 : 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 bg-slate-900 border border-purple-500/30 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.2)] pointer-events-none z-20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
            <span className="text-[9px] font-mono text-purple-400 font-bold tracking-wider select-none flex items-center gap-1.5">
              NEURAL
              <Sparkles className="w-3 h-3 text-purple-400 animate-spin" style={{ animationDuration: '4s' }} />
            </span>
          </motion.div>
        );
      case "unforgettable":
        return (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? -45 : 10, scale: isHovered ? 1 : 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 bg-slate-900 border border-amber-500/30 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,158,11,0.2)] pointer-events-none z-20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
            <span className="text-[9px] font-mono text-amber-400 font-bold tracking-wider select-none flex items-center gap-1.5">
              ETERNAL
              <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            </span>
          </motion.div>
        );
      default:
        return null;
    }
  };

  const getAccentColor = () => {
    switch (type) {
      case "alive":
        return "hover:text-emerald-400 hover:border-emerald-500/30";
      case "intelligent":
        return "hover:text-purple-400 hover:border-purple-500/30";
      case "unforgettable":
        return "hover:text-amber-400 hover:border-amber-500/30";
    }
  };

  return (
    <span
      onMouseEnter={() => {
        setIsHovered(true);
        triggerScramble();
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative inline-block transition-colors duration-300 font-black cursor-default select-none border-b border-dashed border-white/10 pb-0.5 mr-[0.25em] ${getAccentColor()}`}
    >
      {renderSymbol()}
      <span>{displayText}</span>
    </span>
  );
}

function ScrollRevealParagraph({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="text-zinc-400 font-light text-base md:text-lg max-w-2xl leading-relaxed flex flex-wrap">
      {words.map((word, i) => (
        <motion.span
          initial={{ opacity: 0.2, y: 5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.02, ease: "easeOut" }}
          key={i}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

export default function About() {
  const whyChooseUs = [
    "High-Performance (100% Lighthouse targets)",
    "AI-Assisted accelerated dev pipeline",
    "Modern, responsive UI/UX design systems",
    "Mobile-first fluid adaptive layouts",
    "Scalable, type-safe Next.js architecture",
    "Cinematic scroll-linked custom physics",
    "SEO-ready, fully structured semantic schemas",
  ];

  const roadmap: WIPRoadmap[] = [
    { phase: "01", name: "AI Website Builder Interface", status: "Active Coding", color: "from-cyan-500 to-blue-500" },
    { phase: "02", name: "Smart Client Analytics portal", status: "In Design", color: "from-purple-500 to-pink-500" },
    { phase: "03", name: "One-click Vercel deployment hooks", status: "In Strategy", color: "from-indigo-500 to-blue-600" },
    { phase: "04", name: "Cognitive SEO & indexing assistant", status: "Planned", color: "from-amber-500 to-orange-500" },
  ];

  const quoteText = '“WE BELIEVE WEBSITES SHOULD FEEL ALIVE, INTELLIGENT, AND UNFORGETTABLE.”';
  const quoteWords = quoteText.split(" ");

  return (
    <section id="about" className="relative py-40 bg-[#000000] border-t border-b border-white/5 overflow-hidden">
      {/* Dynamic ambient backlights */}
      <div className="absolute top-[20%] right-0 w-[400px] h-[400px] rounded-full bg-slate-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-0 w-[350px] h-[350px] rounded-full bg-slate-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core Vision & Team Positioning */}
        <div className="max-w-4xl mb-32">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
              STUDIO PHILOSOPHY &amp; VISION
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-8 flex flex-wrap items-baseline">
            {quoteWords.map((word, i) => {
              if (word.startsWith("ALIVE") || word.includes("ALIVE")) {
                return <ConceptWord key={i} word={word} type="alive" />;
              }
              if (word.startsWith("INTELLIGENT") || word.includes("INTELLIGENT")) {
                return <ConceptWord key={i} word={word} type="intelligent" />;
              }
              if (word.startsWith("UNFORGETTABLE") || word.includes("UNFORGETTABLE")) {
                return <ConceptWord key={i} word={word} type="unforgettable" />;
              }
              return <GlyphScrambleWord key={i} word={word} />;
            })}
          </h2>
          
          <ScrollRevealParagraph text="We are a small team focused on building modern digital experiences with AI, motion design, and scalable web technologies. We may be a growing team, but we build with the standards of top-tier digital studios." />
        </div>

        {/* Dynamic Detail split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left panel: Capabilities */}
          <div className="lg:col-span-7 bg-slate-950/40 border border-white/5 p-8 rounded-[2rem] backdrop-blur-xl">
            <div className="flex items-center gap-2 mb-6">
              <Compass className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold text-white tracking-widest uppercase">
                STUDIO CORE CAPABILITIES
              </h3>
            </div>
            
            <ul className="flex flex-col gap-5 text-xs font-light text-slate-400">
              {whyChooseUs.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 180, 
                    damping: 20, 
                    delay: index * 0.05 
                  }}
                  className="flex items-center gap-3 border-b border-white/5 pb-4 last:border-none last:pb-0 group"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:scale-110" />
                  <span className="transition-colors group-hover:text-zinc-200">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right panel: Roadmap */}
          <div className="lg:col-span-5 bg-slate-950/30 border border-white/5 rounded-[2rem] p-8 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />

            <div className="flex items-center gap-2 mb-8">
              <Milestone className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold text-white tracking-widest uppercase">
                FUTURE DEV ROADMAP
              </h3>
            </div>

            <div className="flex flex-col gap-8 relative">
              {/* Central connecting line */}
              <div className="absolute left-[3px] top-2 bottom-2 w-[1px] bg-white/5" />

              {roadmap.map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 150, 
                    damping: 22, 
                    delay: idx * 0.1 
                  }}
                  key={idx} 
                  className="flex items-start gap-5 pl-4 relative group"
                >
                  {/* Neon expanding indicator point */}
                  <div className="absolute -left-[1.5px] top-[5px] h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-70" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white border border-black shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-500 block mb-1 font-mono uppercase tracking-wider">
                      PHASE {item.phase} &mdash; <span className="text-zinc-400">{item.status}</span>
                    </span>
                    <span className="text-xs font-bold text-white tracking-wider block group-hover:text-zinc-200 transition-colors">
                      {item.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
