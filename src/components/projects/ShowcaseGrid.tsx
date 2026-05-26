"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Compass, Filter, Sparkles } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: "saas" | "assets" | "domains" | "physical";
  categoryLabel: string;
  desc: string;
  imageGlow: string;
  stats: string;
  link: string;
}

// Word-by-word text mask reveal animation
function ScrollRevealHeading({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <h2 className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] py-[0.05em]">
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.8,
              delay: i * 0.04,
              ease: [0.215, 0.61, 0.355, 1], // Dreamy Awwwards cubic-bezier
            }}
            className="inline-block font-sans"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

// Parallax scrolling card wrapper
function ParallaxCard({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Even cards float slightly up, odd cards float slightly down
  const parallaxOffset = index % 2 === 0 ? [-30, 30] : [30, -30];
  const y = useTransform(scrollYProgress, [0, 1], parallaxOffset);

  return (
    <motion.div ref={ref} style={{ y }} className="w-full">
      {children}
    </motion.div>
  );
}

function ProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const renderGraphic = () => {
    switch (project.id) {
      case "aethersaas":
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/20 to-blue-950/20 flex flex-col p-4 font-mono text-[9px] text-cyan-400/80">
            <div className="flex items-center gap-1.5 pb-2 border-b border-white/5 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
              <span className="text-[8px] text-zinc-500 ml-1">aether-engine.sh</span>
            </div>
            <div className="space-y-1">
              <p className="text-zinc-500">$ npx aether --deploy</p>
              <p className="text-emerald-400">✓ Optimization pass completed</p>
              <p className="text-cyan-300 animate-pulse">⚡ Vercel Deployment successful [11.8s]</p>
            </div>
          </div>
        );
      case "novacore":
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950/20 to-pink-950/20 flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center gap-2">
              <div className="w-16 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] text-purple-300 shadow-lg transform -rotate-6 translate-x-2">Button</div>
              <div className="w-20 h-14 rounded-xl bg-slate-900/60 border border-white/15 flex flex-col justify-between p-2 shadow-2xl z-10 scale-105">
                <div className="w-8 h-1 bg-white/20 rounded" />
                <div className="w-12 h-2.5 bg-purple-500/40 rounded animate-pulse" />
              </div>
              <div className="w-16 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] text-pink-300 shadow-lg transform rotate-6 -translate-x-2">Input</div>
            </div>
          </div>
        );
      case "helios":
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 to-teal-950/20 flex items-center justify-center overflow-hidden">
            <div className="absolute w-24 h-24 rounded-full bg-emerald-500/10 blur-2xl animate-pulse" />
            <span className="text-3xl font-black text-white tracking-tighter z-10 bg-gradient-to-r from-white via-emerald-100 to-zinc-400 bg-clip-text text-transparent drop-shadow-md">
              helios.ai
            </span>
          </div>
        );
      case "solstice":
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950/20 to-orange-950/20 flex items-center justify-center p-4">
            <div className="w-28 h-18 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-3.5 flex items-center justify-between shadow-2xl relative">
              <div className="flex flex-col justify-between h-full">
                <span className="text-[10px] text-zinc-400 font-medium">Solstice</span>
                <span className="text-xl font-bold text-white leading-none">24°</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 shadow-[0_0_12px_rgba(245,158,11,0.5)] flex items-center justify-center animate-spin" style={{ animationDuration: '10s' }}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        );
      case "apexwork":
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-rose-950/20 to-red-950/20 flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-28 h-18 border border-white/10 rounded-lg flex flex-col justify-between p-2.5 bg-zinc-950/80 shadow-2xl">
              <div className="flex justify-between items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[7px] text-zinc-500 font-mono">SYS.APEX-C0</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-sm ${i < 6 ? 'bg-rose-500/30 border border-rose-500/50' : 'bg-white/5'}`} />
                ))}
              </div>
            </div>
          </div>
        );
      case "vesper":
        return (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-indigo-950/20 flex items-center justify-center p-4 overflow-hidden">
            <svg className="w-full h-full opacity-60" viewBox="0 0 120 70">
              <line x1="20" y1="35" x2="60" y2="15" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1="20" y1="35" x2="60" y2="55" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1="60" y1="15" x2="100" y2="35" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1="60" y1="55" x2="100" y2="35" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <circle cx="20" cy="35" r="3" fill="#3b82f6" />
              <circle cx="60" cy="15" r="3" fill="#6366f1" />
              <circle cx="60" cy="55" r="3" fill="#818cf8" />
              <circle cx="100" cy="35" r="3" fill="#60a5fa" />
            </svg>
            <span className="absolute text-[9px] font-mono text-blue-400 bg-blue-950/40 border border-blue-500/20 py-0.5 px-2.5 rounded-full backdrop-blur-sm shadow-xl">
              vesperlabs.co
            </span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group relative h-[420px] rounded-[2rem] overflow-hidden bg-slate-950/30 flex flex-col justify-between p-6 border border-white/5 hover:border-white/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-all duration-500"
    >
      {/* Spotlight Cursor-Tracking Glow */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 80%)`,
          }}
        />
      )}

      {/* Decorative colored glow splash */}
      <div
        className={`absolute -inset-10 bg-gradient-to-tr ${project.imageGlow} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
      />

      {/* Card Header: Category + Index */}
      <div className="flex items-center justify-between z-10">
        <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-slate-300 animate-pulse" />
          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
            {project.categoryLabel}
          </span>
        </div>
        <span className="text-xs font-mono font-bold text-slate-700 tracking-wider">
          0{idx + 1}
        </span>
      </div>

      {/* Modern custom graphics showcase area */}
      <div className="relative w-full h-[150px] rounded-2xl overflow-hidden bg-black/60 border border-white/5 mt-5 mb-3 flex items-center justify-center group-hover:border-white/10 transition-colors z-10">
        {renderGraphic()}
      </div>

      {/* Project Info Bottom */}
      <div className="z-10 mt-auto">
        <h3 className="text-xl font-black text-white tracking-tight mb-2 group-hover:text-slate-300 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs text-zinc-400 font-light leading-relaxed mb-4">
          {project.desc}
        </p>

        <div className="flex items-center justify-between pt-3.5 border-t border-white/5">
          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
            {project.stats}
          </span>
          <a
            href={project.link}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white hover:text-black border border-white/10 flex items-center justify-center transition-all duration-300 group/btn shadow-md"
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover/btn:text-[#000000] transition-colors" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShowcaseGrid() {
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { id: "all", name: "All Masterpieces" },
    { id: "saas", name: "SaaS Platforms" },
    { id: "assets", name: "Digital Assets" },
    { id: "domains", name: "Premium Domains" },
    { id: "physical", name: "Physical Collectibles" },
  ];

  const projects: ProjectItem[] = [
    {
      id: "aethersaas",
      title: "Aether Engine",
      category: "saas",
      categoryLabel: "SaaS Platform",
      desc: "Fully autonomous neural website generator deploying to Vercel in 12 seconds flat.",
      imageGlow: "from-cyan-500/10 to-blue-500/5",
      stats: "React • Next.js • AI Model",
      link: "#estimator",
    },
    {
      id: "novacore",
      title: "NovaCore Figma System",
      category: "assets",
      categoryLabel: "UI/UX Design Asset",
      desc: "A stunning 240+ section design system built with variables, dark mode, and autolayout 5.0.",
      imageGlow: "from-purple-500/10 to-pink-500/5",
      stats: "Framer • React UI • Figma",
      link: "#estimator",
    },
    {
      id: "helios",
      title: "helios.ai",
      category: "domains",
      categoryLabel: "Premium Domain Asset",
      desc: "Curated ultra-short artificial intelligence brand identity with a custom domain portfolio.",
      imageGlow: "from-emerald-500/10 to-teal-500/5",
      stats: "Value: High • Brand Identity",
      link: "#estimator",
    },
    {
      id: "solstice",
      title: "Solstice iOS Interface",
      category: "saas",
      categoryLabel: "Mobile Application",
      desc: "Luxurious weather tracking and planetary alignment software utilizing gorgeous glass design.",
      imageGlow: "from-amber-500/10 to-orange-500/5",
      stats: "SwiftUI • Live Activities",
      link: "#estimator",
    },
    {
      id: "apexwork",
      title: "Apex Carbon Station",
      category: "physical",
      categoryLabel: "Physical Collector Item",
      desc: "A custom modular carbon-fiber and titanium developer workspace designed for productivity.",
      imageGlow: "from-rose-500/10 to-red-500/5",
      stats: "Custom Build • Ergonomics",
      link: "#estimator",
    },
    {
      id: "vesper",
      title: "vesperlabs.co",
      category: "domains",
      categoryLabel: "Premium Domain Asset",
      desc: "Premium agency brand identity and domain portfolio registered with premium DNS integration.",
      imageGlow: "from-blue-600/10 to-indigo-500/5",
      stats: "Brandable • DNS • Managed",
      link: "#estimator",
    },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="showcase" className="relative py-40 bg-[#000000] overflow-hidden">
      {/* Decorative side lights */}
      <div className="absolute top-[20%] right-0 w-[300px] h-[300px] rounded-full bg-slate-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-0 w-[350px] h-[350px] rounded-full bg-slate-400/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Compass className="w-4 h-4 text-primary animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                THE CATALOG OF WONDERS
              </span>
            </div>
            {/* Elegant word-by-word mask reveal scroll trigger */}
            <ScrollRevealHeading
              text="EVERYTHING I BUILD AND OWN."
              className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white leading-none flex flex-col"
            />
          </div>
          <p className="text-slate-400 font-light tracking-wide max-w-md text-sm md:text-base leading-relaxed">
            A premium collection ranging from high-converting SaaS systems to high-value domain names and visual assets. Filter by category to explore the archive.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap items-center gap-3 mb-24 pb-4 border-b border-white/5">
          <Filter className="w-4 h-4 text-slate-500 mr-2" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                filter === cat.id
                  ? "text-[#000000]"
                  : "text-slate-400 hover:text-white border border-white/5 hover:border-white/10"
              }`}
            >
              {filter === cat.id && (
                <motion.div
                  layoutId="activeFilterTab"
                  className="absolute inset-0 bg-white rounded-full z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Project Cards Asymmetric Layout Grid with Scroll Parallax */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 items-start">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ParallaxCard key={project.id} index={idx}>
                <ProjectCard project={project} idx={idx} />
              </ParallaxCard>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
