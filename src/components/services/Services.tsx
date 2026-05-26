"use client";

import { motion as motionFramer, AnimatePresence } from "framer-motion";
import { Cpu, Layout, FastForward, Compass, Sparkles, X, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { useRef, useState } from "react";

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  icon: any;
  spanClass: string;
  glow: string;
  stamp: string;
  accentClass: string;
  details: string[];
}

function ServiceCard({ 
  ser, 
  index, 
  onExpand 
}: { 
  ser: ServiceItem; 
  index: number; 
  onExpand: (id: string) => void 
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    const rY = (mouseX / (width / 2)) * 6;
    const rX = -(mouseY / (height / 2)) * 6;
    
    setRotateX(rX);
    setRotateY(rY);
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const Icon = ser.icon;

  return (
    <motionFramer.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onExpand(ser.id)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      style={{ 
        transformStyle: "preserve-3d", 
        perspective: 1000 
      }}
      animate={{ 
        rotateX, 
        rotateY,
        y: isHovered ? -5 : 0
      }}
      layoutId={`card-${ser.id}`}
      className={`relative overflow-hidden bg-slate-950/30 rounded-3xl p-8 border border-white/5 flex flex-col justify-between h-[300px] transition-all duration-500 hover:border-white/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] cursor-pointer ${ser.spanClass}`}
    >
      {/* Mouse Tracking Radial Spotlight */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${ser.glow}, transparent 80%)`,
          }}
        />
      )}

      {/* Decorative corner tag blueprint stamp */}
      <span className="absolute top-6 right-6 text-[9px] font-mono font-bold text-slate-700 tracking-wider z-10 select-none">
        {ser.stamp}
      </span>

      <div className="z-10" style={{ transform: "translateZ(20px)" }}>
        {/* Glowing/Scaling Icon Container */}
        <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 mb-6 transition-all duration-300 ${
          isHovered ? `scale-110 ${ser.accentClass} border-white/20 shadow-md` : ""
        }`}>
          <Icon className="w-5 h-5 transition-transform" />
        </div>
        <h3 className="text-2xl font-black text-white tracking-tight mb-4">
          {ser.title}
        </h3>
      </div>

      <div className="flex items-center justify-between z-10" style={{ transform: "translateZ(10px)" }}>
        <p className="text-xs text-slate-400 font-light leading-relaxed max-w-[80%]">
          {ser.desc}
        </p>
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest group-hover:text-white transition-colors">
          Expand &rarr;
        </span>
      </div>
    </motionFramer.div>
  );
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  
  const services: ServiceItem[] = [
    {
      id: "ser-1",
      title: "Premium Web Engineering",
      desc: "Architecting top-tier Next.js, React, and Node.js solutions running on highly performant frameworks. Fully type-safe and optimized for production bundle speed.",
      icon: Layout,
      spanClass: "md:col-span-2",
      glow: "rgba(0, 245, 255, 0.12)",
      stamp: "[ENG.01]",
      accentClass: "text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
      details: [
        "Partial Prerendering (PPR) & React Server Components",
        "Edge Functions & Global CDN Routing networks",
        "Type-Safe Architecture with custom static checks",
        "Incremental Static Regeneration (ISR) integrations",
      ],
    },
    {
      id: "ser-2",
      title: "Heavenly UI/UX Design",
      desc: "Delivering cinematic wireframes and ultra-modern interactive screens designed to capture trust instantly. Highly detailed variable setups in Figma.",
      icon: Compass,
      spanClass: "md:col-span-1",
      glow: "rgba(168, 85, 247, 0.12)",
      stamp: "[DSN.02]",
      accentClass: "text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]",
      details: [
        "Cinematic dark-mode layouts & micro-animations",
        "Figma variables with autolayout 5.0 tokens",
        "High-fidelity interactive prototype models",
        "Custom SVG visual asset engineering layout",
      ],
    },
    {
      id: "ser-3",
      title: "AI Cognitive Pipelines",
      desc: "Integrating intelligent agents, autonomous vector databases, and highly structured LLM workflows that act as active contributors to your products.",
      icon: Cpu,
      spanClass: "md:col-span-1",
      glow: "rgba(234, 179, 8, 0.12)",
      stamp: "[AI.03]",
      accentClass: "text-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.3)]",
      details: [
        "Structured JSON schema model response layers",
        "Vector database lookup indexes (Pinecone / Milvus)",
        "Autonomous LLM agents executing pipelines",
        "Context-injected prompt engineering matrices",
      ],
    },
    {
      id: "ser-4",
      title: "Absolute Speed Optimization",
      desc: "Securing flawless Core Web Vitals, 100/100 Lighthouse indicators, and lightweight scroll-acceleration libraries. A fast website leads directly to client trust.",
      icon: FastForward,
      spanClass: "md:col-span-2",
      glow: "rgba(59, 130, 246, 0.12)",
      stamp: "[PERF.04]",
      accentClass: "text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]",
      details: [
        "Lighthouse 100/100 Core Web Vital benchmark",
        "Lazy loading image assets & dynamic code-split imports",
        "CSS/JS bundle size reduction optimization",
        "Hardware-accelerated scroll animation ticking",
      ],
    },
  ];

  const expandedService = services.find((s) => s.id === expandedCardId);

  return (
    <section id="services" className="relative py-32 bg-[#020205] overflow-hidden">
      {/* Visual background elements */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-secondary/5 blur-[120px] pointer-events-none z-0" />

      {/* Blueprint SVG Matrix Grid Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-screen z-0">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
            <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">
              STUDIO SERVICES &amp; SPECS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">
            WHAT WE ARCHITECT
          </h2>
          <p className="text-slate-400 font-light max-w-xl text-sm leading-relaxed">
            Delivering bespoke high-end assets. We combine mathematical structure with fine art aesthetic interfaces.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((ser, index) => (
            <ServiceCard 
              key={ser.id} 
              ser={ser} 
              index={index} 
              onExpand={(id) => setExpandedCardId(id)} 
            />
          ))}
        </div>
      </div>

      {/* Bento Expander Shared Layout Dialog Modal */}
      <AnimatePresence>
        {expandedService && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            <motionFramer.div
              layoutId={`card-${expandedService.id}`}
              className="relative w-full max-w-2xl bg-slate-950 border border-white/10 p-8 rounded-[2rem] shadow-2xl flex flex-col justify-between overflow-hidden cursor-default"
            >
              {/* Floating ambient lights inside modal */}
              <div 
                className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[60px] opacity-20 pointer-events-none"
                style={{ backgroundColor: expandedService.id === "ser-1" ? "#00f5ff" : expandedService.id === "ser-2" ? "#a855f7" : expandedService.id === "ser-3" ? "#eab308" : "#3b82f6" }}
              />

              {/* Monospace header stamp */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5 relative z-10">
                <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                  SPECIFICATION MANUAL {expandedService.stamp}
                </span>
                <button
                  onClick={() => setExpandedCardId(null)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all duration-200 hover:rotate-90"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Title & Icon */}
              <div className="flex items-start gap-4 mb-6 relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 ${expandedService.accentClass}`}>
                  {(() => {
                    const IconComp = expandedService.icon;
                    return <IconComp className="w-5 h-5" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight leading-none mb-2">
                    {expandedService.title}
                  </h3>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    ACTIVE ARCHITECTURAL MODULE
                  </span>
                </div>
              </div>

              {/* Detailed Description */}
              <p className="text-sm text-zinc-300 font-light leading-relaxed mb-8 relative z-10">
                {expandedService.desc} Our studio ensures high-performance loading parameters, type-safe structures, and aesthetic layouts aligned with top-tier industry benchmarks.
              </p>

              {/* Technical Specifications checklist */}
              <div className="space-y-4 mb-8 relative z-10">
                <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase block mb-2">
                  Technical Checklist Parameters
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {expandedService.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white/2 border border-white/5 p-3.5 rounded-2xl">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs font-light text-zinc-300 tracking-wide">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action and Metrics */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/5 relative z-10">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                    READY FOR IMMEDIATE INJECTION
                  </span>
                </div>
                <button
                  onClick={() => setExpandedCardId(null)}
                  className="px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
                >
                  Confirm Specifications
                </button>
              </div>
            </motionFramer.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
