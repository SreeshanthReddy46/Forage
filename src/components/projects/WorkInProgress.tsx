"use client";

import { useState, useRef, useEffect } from "react";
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

class FirecrackerSpark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  isStar: boolean;
  rotation: number;
  rotationSpeed: number;
  drag: number;
  gravity: number;

  constructor(x: number, y: number, angle: number, theme: "design" | "dev" | "refine") {
    this.x = x;
    this.y = y;
    this.px = x;
    this.py = y;
    
    // Controlled initial velocity so sparks remain within the corners
    const speed = Math.random() * 2.8 + 1.0;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    
    this.size = Math.random() * 1.6 + 0.6;
    this.alpha = 1.0;
    this.decay = Math.random() * 0.022 + 0.012;
    this.isStar = Math.random() > 0.4;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.12;
    this.drag = 0.95; 
    this.gravity = 0.08; 

    // Mix theme colors with bright celebratory firecracker spark colors!
    let colors: string[] = [];
    const baseColors = ["255, 255, 255"]; // always have white sparks
    
    // Celebratory firecracker colors (vibrant, premium, gorgeous palette)
    const multiColors = [
      "251, 191, 36", // gold/amber
      "249, 115, 22", // electric orange
      "239, 68, 68",  // bright red
      "16, 185, 129", // emerald green
      "236, 72, 153", // hot pink/magenta
      "59, 130, 246", // bright electric blue
      "168, 85, 247", // bright purple
    ];
    
    if (theme === "design") {
      colors = [...baseColors, "34, 211, 238", "6, 182, 212", "165, 243, 252"];
    } else if (theme === "dev") {
      colors = [...baseColors, "129, 140, 248", "99, 102, 241", "199, 210, 254"];
    } else {
      colors = [...baseColors, "192, 132, 252", "168, 85, 247", "233, 213, 255"];
    }

    // 45% chance of spawning a colorful celebratory firecracker spark instead of a theme spark!
    if (Math.random() < 0.45) {
      this.color = multiColors[Math.floor(Math.random() * multiColors.length)];
    } else {
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
  }

  update() {
    this.px = this.x;
    this.py = this.y;
    this.vx *= this.drag;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
    this.rotation += this.rotationSpeed;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.alpha <= 0) return;

    ctx.save();
    
    ctx.beginPath();
    ctx.moveTo(this.px, this.py);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = `rgba(${this.color}, ${this.alpha * 0.7})`;
    ctx.lineWidth = this.size * 1.2;
    ctx.lineCap = "round";
    ctx.shadowBlur = this.size * 4;
    ctx.shadowColor = `rgba(${this.color}, ${this.alpha * 0.7})`;
    ctx.stroke();

    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.shadowBlur = this.size * 7;
    ctx.shadowColor = `rgba(${this.color}, ${this.alpha * 0.9})`;

    if (this.isStar) {
      const spikes = 4;
      const outerRadius = this.size * 2.4;
      const innerRadius = this.size * 0.45;
      let rot = Math.PI / 2 * 3;
      let x = 0;
      let y = -outerRadius;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(0, -outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = Math.cos(rot) * outerRadius;
        y = Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = Math.cos(rot) * innerRadius;
        y = Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(0, -outerRadius);
      ctx.closePath();
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.fill();
    }

    ctx.restore();
  }
}

interface SparklesCanvasProps {
  isHovered: boolean;
  theme: "design" | "dev" | "refine";
  intensity?: "low" | "high";
}

function SparklesCanvas({ isHovered, theme, intensity = "low" }: SparklesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparklesRef = useRef<any[]>([]);
  const frameIdRef = useRef<number | null>(null);
  const isHoveredRef = useRef(isHovered);

  // Sync state cleanly into a mutable ref to prevent dropped frame loops on fast hovers
  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  // Effect 1: Trigger explosion burst IMMEDIATELY on hover enter!
  useEffect(() => {
    if (isHovered) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      
      const margin = 64; 
      const corners = [
        { x: margin, y: margin },
        { x: width - margin, y: margin },
        { x: margin, y: height - margin },
        { x: width - margin, y: height - margin },
      ];

      corners.forEach((corner) => {
        const burstCount = intensity === "high" ? 18 : 12;
        for (let i = 0; i < burstCount; i++) {
          const angle = Math.random() * Math.PI * 2;
          sparklesRef.current.push(new FirecrackerSpark(corner.x, corner.y, angle, theme));
        }
      });
    }
  }, [isHovered, theme, intensity]);

  // Effect 2: Stable, high-performance animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });
    resizeObserver.observe(canvas);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const margin = 64; 
      const corners = [
        { x: margin, y: margin },
        { x: width - margin, y: margin },
        { x: margin, y: height - margin },
        { x: width - margin, y: height - margin },
      ];

      const currentHovered = isHoveredRef.current;

      // Continuous active spray only while hovered
      if (currentHovered) {
        corners.forEach((corner) => {
          const spawnRate = intensity === "high" ? 0.35 : 0.25;
          if (Math.random() < spawnRate) {
            const count = Math.random() < 0.5 ? 1 : 2;
            for (let i = 0; i < count; i++) {
              const angle = Math.random() * Math.PI * 2;
              sparklesRef.current.push(new FirecrackerSpark(corner.x, corner.y, angle, theme));
            }
          }
        });
      }

      // Update and draw sparkles
      sparklesRef.current = sparklesRef.current.filter((sparkle) => {
        sparkle.update();
        sparkle.draw(ctx);
        return sparkle.alpha > 0;
      });

      if (currentHovered || sparklesRef.current.length > 0) {
        frameIdRef.current = requestAnimationFrame(tick);
      } else {
        frameIdRef.current = null;
      }
    };

    if (isHovered || sparklesRef.current.length > 0) {
      if (!frameIdRef.current) {
        frameIdRef.current = requestAnimationFrame(tick);
      }
    }

    return () => {
      resizeObserver.disconnect();
      if (frameIdRef.current) {
        cancelAnimationFrame(frameIdRef.current);
      }
    };
  }, [theme, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute -inset-16 w-[calc(100%+128px)] h-[calc(100%+128px)] pointer-events-none z-10"
    />
  );
}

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
      className="relative rounded-3xl p-6 bg-slate-950/30 border border-white/5 group hover:border-white/10 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 cursor-default"
    >
      <SparklesCanvas 
        isHovered={isHovered} 
        theme={task.stage} 
        intensity="high" 
      />

      <div className="electric-current-border" />

      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0 animate-pulse-glow"
          style={{
            background: task.stage === "design"
              ? `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6,182,212,0.08), transparent 80%)`
              : task.stage === "dev"
              ? `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99,102,241,0.08), transparent 80%)`
              : `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168,85,247,0.08), transparent 80%)`,
          }}
        />
      )}

      <div className="flex items-center justify-between mb-5 z-10 relative" style={{ transform: "translateZ(20px)" }}>
        <span className="text-sm font-bold text-white tracking-tight group-hover:text-zinc-200 transition-colors">
          {task.name}
        </span>
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${cfg.color}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${cfg.color} ${cfg.glow}`} />
          </div>
          <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
            {task.statusText}
          </span>
        </div>
      </div>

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

interface WIPColumnProps {
  phase: "design" | "dev" | "refine";
  pIdx: number;
  phaseTasks: WIPTask[];
  phaseInfo: { title: string; desc: string };
  cfg: any;
}

function WIPColumn({ phase, pIdx, phaseTasks, phaseInfo, cfg }: WIPColumnProps) {
  const columnRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!columnRef.current) return;
    const rect = columnRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={columnRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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
      className="flex flex-col bg-slate-950/20 border border-white/5 rounded-3xl p-6 backdrop-blur-sm relative group/column hover:border-white/10 hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] transition-all duration-500"
    >
      <SparklesCanvas 
        isHovered={isHovered} 
        theme={phase} 
        intensity="low" 
      />

      <div className="electric-current-border" />

      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 z-0"
          style={{
            background: phase === "design"
              ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6,182,212,0.04), transparent 80%)`
              : phase === "dev"
              ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99,102,241,0.04), transparent 80%)`
              : `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168,85,247,0.04), transparent 80%)`,
          }}
        />
      )}

      <div className={`absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-${phase === 'design' ? 'cyan' : phase === 'dev' ? 'indigo' : 'purple'}-500 to-transparent opacity-60 z-10`} />

      <div className="flex items-center justify-between mb-2 z-10 relative">
        <h3 className="text-xs font-black text-white tracking-widest uppercase flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.color} ${cfg.glow}`} />
          {phaseInfo.title}
        </h3>
        <div className="flex gap-1.5">
          <CircleDot className="w-3.5 h-3.5 text-zinc-700" />
        </div>
      </div>
      <p className="text-[11px] text-zinc-500 font-light mb-8 z-10 relative">
        {phaseInfo.desc}
      </p>

      <div className="flex flex-col gap-6 z-10 relative">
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
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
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
              <WIPColumn
                key={phase}
                phase={phase as "design" | "dev" | "refine"}
                pIdx={pIdx}
                phaseTasks={phaseTasks}
                phaseInfo={phaseInfo}
                cfg={cfg}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

