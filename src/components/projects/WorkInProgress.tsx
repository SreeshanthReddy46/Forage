"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Hammer, CircleDot, GitBranch } from "lucide-react";

interface WIPTask {
  id: string;
  name: string;
  stage: "design" | "dev" | "refine";
  progress: number; // Percentage
  statusText: string;
  lastCommit: string;
  details: string;
}

const getStageConfig = (stage: string) => {
  switch (stage) {
    case "design":
      return {
        label: "Design Phase",
        color: "bg-cyan-500",
        glow: "shadow-[0_0_12px_rgba(6,182,212,0.6)]",
        border: "border-cyan-500/20",
        bg: "bg-cyan-500/10",
        textColor: "text-cyan-400",
      };
    case "dev":
      return {
        label: "Dev Core",
        color: "bg-indigo-500",
        glow: "shadow-[0_0_12px_rgba(99,102,241,0.6)]",
        border: "border-indigo-500/20",
        bg: "bg-indigo-500/10",
        textColor: "text-indigo-400",
      };
    case "refine":
      return {
        label: "Refinement",
        color: "bg-purple-500",
        glow: "shadow-[0_0_12px_rgba(168,85,247,0.6)]",
        border: "border-purple-500/20",
        bg: "bg-purple-500/10",
        textColor: "text-purple-400",
      };
    default:
      return {
        label: "Unknown",
        color: "bg-zinc-500",
        glow: "",
        border: "border-zinc-500/20",
        bg: "bg-zinc-500/10",
        textColor: "text-zinc-400",
      };
  }
};

function WIPCard({ task }: { task: WIPTask }) {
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
    
    // Calculate relative mouse coordinates centered inside card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Calculate rotation angles (max 6 degrees tilt for high precision feel)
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

  const cfg = getStageConfig(task.stage);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ 
        transformStyle: "preserve-3d", 
        perspective: 1000 
      }}
      animate={{ 
        rotateX, 
        rotateY,
        y: isHovered ? -6 : 0
      }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 25 
      }}
      className="relative rounded-3xl p-6 bg-slate-950/30 border border-white/5 group hover:border-white/10 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 overflow-hidden cursor-default"
    >
      {/* Spotlight coordinates glow */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
          style={{
            background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 80%)`,
          }}
        />
      )}

      {/* Task Header: Name + Pulsing neon stage */}
      <div className="flex items-center justify-between mb-5 z-10 relative" style={{ transform: "translateZ(20px)" }}>
        <span className="text-sm font-bold text-white tracking-tight group-hover:text-zinc-200 transition-colors">
          {task.name}
        </span>
        <div className="flex items-center gap-2">
          {/* Neon Pulse Ring Indicator */}
          <div className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${cfg.color}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${cfg.color} ${cfg.glow}`} />
          </div>
          <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
            {task.statusText}
          </span>
        </div>
      </div>

      {/* Modern Shimmer Progress Bar */}
      <div className="mb-5 z-10 relative" style={{ transform: "translateZ(10px)" }}>
        <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-2 font-mono">
          <span>COMPLETENESS</span>
          <span className="font-bold text-white">{task.progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative border border-white/[0.02]">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${task.progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className={`h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 relative`}
          >
            {/* Infinite Gradient Shimmer Wave */}
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2"
            />
          </motion.div>
        </div>
      </div>

      <p className="text-[11px] text-zinc-400 font-light leading-relaxed mb-5 z-10 relative">
        {task.details}
      </p>

      {/* Simulated UNIX terminal git logs */}
      <div 
        className="flex items-start gap-2.5 bg-black/60 border border-white/5 p-3 rounded-xl text-zinc-400 font-mono text-[9px] leading-relaxed shadow-inner z-10 relative group-hover:border-white/10 transition-colors"
        style={{ transform: "translateZ(15px)" }}
      >
        <GitBranch className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.3)]" />
        <div className="flex flex-wrap items-center gap-1 break-all">
          <span className="text-zinc-600 font-bold">commit:</span>
          <span>{task.lastCommit}</span>
          <motion.span
            animate={{ opacity: [0, 1] }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.5, ease: "easeInOut" }}
            className="w-[4px] h-[10px] bg-emerald-400 inline-block align-middle ml-0.5"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function WorkInProgress() {
  const activeTasks: WIPTask[] = [
    {
      id: "wip-1",
      name: "Helios Cognition Engine",
      stage: "dev",
      progress: 75,
      statusText: "Refining API callbacks",
      lastCommit: "feat(core): optimized canvas rendering thresholds",
      details: "Embedding automated deep-space visual analytics inside the premium client dashboard.",
    },
    {
      id: "wip-2",
      name: "Aether Premium App V2",
      stage: "design",
      progress: 90,
      statusText: "Finalizing asset layouts",
      lastCommit: "docs(ux): completed dark mode wireframes & dynamic vectors",
      details: "Moving to cinematic isometric vector animations designed to make users feel in heaven.",
    },
    {
      id: "wip-3",
      name: "Nova UI Component Pack",
      stage: "refine",
      progress: 40,
      statusText: "Polishing blur ratios",
      lastCommit: "style(glass): aligned shadow pulse intervals across screens",
      details: "Testing micro-interactive floating modules for performance optimization.",
    },
  ];

  return (
    <section id="wip" className="relative py-32 bg-[#040409] border-t border-b border-white/5 overflow-hidden">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
            <Hammer className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">
              LIVE DEVELOPMENT PIPELINE
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">
            WORK IN PROGRESS LOGS
          </h2>
          <p className="text-slate-400 font-light max-w-xl text-sm leading-relaxed">
            I believe in absolute clarity. Watch live progress logs, commit streams, and exact development phases in real-time.
          </p>
        </div>

        {/* Pipeline container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {["design", "dev", "refine"].map((phase, pIdx) => {
            const phaseTasks = activeTasks.filter((t) => t.stage === phase);
            const phaseInfo =
              phase === "design"
                ? { title: "DESIGN STAGE", desc: "Crafting luxury interfaces & vectors" }
                : phase === "dev"
                ? { title: "DEVELOPING CORE", desc: "Structuring databases & frameworks" }
                : { title: "REFINEMENT", desc: "Perfecting micro-animations & SEO" };

            const cfg = getStageConfig(phase);

            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  type: "spring", 
                  stiffness: 140, 
                  damping: 22, 
                  delay: pIdx * 0.15 
                }}
                key={phase}
                className="flex flex-col bg-slate-950/20 border border-white/5 rounded-3xl p-6 backdrop-blur-sm relative"
              >
                {/* Column Top Connective Neon Line */}
                <div className={`absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-${phase === 'design' ? 'cyan' : phase === 'dev' ? 'indigo' : 'purple'}-500 to-transparent opacity-60`} />

                {/* Phase header */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-black text-white tracking-widest uppercase flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${cfg.color} ${cfg.glow}`} />
                    {phaseInfo.title}
                  </h3>
                  <div className="flex gap-1.5">
                    <CircleDot className="w-3.5 h-3.5 text-zinc-700" />
                  </div>
                </div>
                <p className="text-[11px] text-zinc-500 font-light mb-8">
                  {phaseInfo.desc}
                </p>

                {/* Tasks inside this phase */}
                <div className="flex flex-col gap-6">
                  {phaseTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 border border-dashed border-white/5 rounded-2xl bg-black/20">
                      <span className="text-[10px] font-bold text-zinc-600 tracking-wider uppercase">
                        All Tasks Completed
                      </span>
                    </div>
                  ) : (
                    phaseTasks.map((task) => (
                      <WIPCard key={task.id} task={task} />
                    ))
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
