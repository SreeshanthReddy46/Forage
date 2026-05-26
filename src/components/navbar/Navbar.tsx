"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { synth } from "@/components/ui/AudioSystem";

export default function Navbar({ loaded = true }: { loaded?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    synth.setMute(newMute);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Showcase", href: "#showcase" },
    { name: "WIP Logs", href: "#wip" },
    { name: "Services", href: "#services" },
    { name: "Price Guide", href: "#estimator" },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navItems.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={loaded ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="fixed top-0 left-0 w-full z-40 pointer-events-none"
      >
        <motion.div
          initial={false}
          animate={{
            width: scrolled ? "92%" : "100%",
            maxWidth: scrolled ? "1100px" : "100%",
            y: scrolled ? 16 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 24,
          }}
          className={`mx-auto border flex items-center justify-between py-4 pointer-events-auto nav-capsule-transition ${
            scrolled
              ? "rounded-full bg-slate-950/75 border-white/[0.08] backdrop-blur-2xl px-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7),0_0_40px_rgba(255,255,255,0.02)]"
              : "rounded-none bg-transparent border-transparent backdrop-blur-none px-8 shadow-none"
          }`}
        >
          {/* Logo */}
          <Magnetic>
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 rounded-lg blur-sm group-hover:bg-white/20 transition-all duration-300" />
                <img
                  src="https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExNDcyNjU2NjZjODE5MThkZDFjNzBhOTg5MTQ0Mzc6c2VkaW1lbnQ6Ly9jMmVkNjhiNTU3YTE1MGMjZmlsZV8wMDAwMDAwMDJjYTg3MjA3OGY3OWMyNTE5OTcxNmY3NSN1bmZ1cmwiLCJ0cyI6IjIwNTk4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiIyNWU5MDIyNjFjNTE4MzQ2OTEwN2IxZDI0NmVmY2UyNGMxOTkwNDZhMWExNzliZmMxNzk2YzBhMDBhODNmMmNkIiwidiI6IjAiLCJnaXptb19pZCI6bnVsbCwiY3MiOm51bGwsImNkbiI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9"
                  alt="FORAGE Logo"
                  className="relative w-7 h-7 rounded-lg object-cover border border-white/10 group-hover:scale-95 transition-transform duration-300 z-10"
                />
              </div>
              <span className="text-lg font-black tracking-[0.25em] text-white group-hover:text-zinc-300 transition-all duration-300">
                FORAGE
              </span>
            </a>
          </Magnetic>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 bg-slate-950/40 border border-white/5 py-1 px-2 rounded-full backdrop-blur-xl relative"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <Magnetic key={item.name}>
                  <a
                    href={item.href}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    className={`text-[12px] font-semibold uppercase tracking-wider transition-all duration-300 relative py-2 px-4.5 block z-10 ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {item.name}

                    {/* Sliding Hover Capsule Highlight */}
                    {hoveredIndex === idx && (
                      <motion.span
                        layoutId="nav-hover-highlight"
                        className="absolute inset-0 bg-white/5 rounded-full -z-10"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}

                    {/* Smooth Scrolling Active Dot */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_#ffffff]"
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      />
                    )}
                  </a>
                </Magnetic>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* Audio Synth Visualizer Toggle */}
            <button
              onClick={toggleMute}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/5 bg-slate-950/40 hover:bg-slate-900/60 hover:border-white/10 active:scale-95 transition-all text-[10px] font-bold text-zinc-400 hover:text-white cursor-pointer select-none"
              aria-label={isMuted ? "Unmute atmospheric soundscape" : "Mute atmospheric soundscape"}
            >
              <span>SOUND</span>
              <div className="flex items-end gap-0.5 h-3 w-5 overflow-hidden shrink-0">
                {[1, 2, 3, 4].map((bar) => (
                  <motion.div
                    key={bar}
                    animate={{
                      height: isMuted ? "3px" : ["3px", "12px", "5px", "10px", "3px"],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8 + bar * 0.1,
                      ease: "easeInOut",
                    }}
                    className="w-[2.5px] bg-primary rounded-full"
                  />
                ))}
              </div>
            </button>

            <Magnetic>
              <a
                href="#estimator"
                className="group/cta relative overflow-hidden inline-flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#000000] uppercase bg-white hover:bg-zinc-100 py-2.5 px-5.5 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.12)] hover:shadow-[0_8px_25px_rgba(255,255,255,0.22)] hover:scale-102"
              >
                <span>Start Project</span>
                <div className="relative w-3.5 h-3.5 overflow-hidden">
                  <ArrowUpRight className="w-3.5 h-3.5 text-black absolute transition-all duration-300 group-hover/cta:translate-x-3.5 group-hover/cta:-translate-y-3.5" />
                  <ArrowUpRight className="w-3.5 h-3.5 text-black absolute -translate-x-3.5 translate-y-3.5 transition-all duration-300 group-hover/cta:translate-x-0 group-hover/cta:translate-y-0" />
                </div>
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-full bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10 active:scale-95 transition-all duration-200"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </motion.div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-4 z-50 rounded-3xl border border-white/10 bg-black/90 backdrop-blur-3xl md:hidden flex flex-col p-6 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
          >
            {/* Header in Drawer */}
            <div className="flex items-center justify-between pb-5 border-b border-white/5">
              <div className="flex items-center gap-2">
                <img
                  src="https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExNDcyNjU2NjZjODE5MThkZDFjNzBhOTg5MTQ0Mzc6c2VkaW1lbnQ6Ly9jMmVkNjhiNTU3YTE1MGMjZmlsZV8wMDAwMDAwMDJjYTg3MjA3OGY3OWMyNTE5OTcxNmY3NSN1bmZ1cmwiLCJ0cyI6IjIwNTk4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiIyNWU5MDIyNjFjNTE4MzQ2OTEwN2IxZDI0NmVmY2UyNGMxOTkwNDZhMWExNzliZmMxNzk2YzBhMDBhODNmMmNkIiwidiI6IjAiLCJnaXptb19pZCI6bnVsbCwiY3MiOm51bGwsImNkbiI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9"
                  alt="FORAGE Logo"
                  className="w-6 h-6 rounded-md object-cover border border-white/10"
                />
                <span className="text-base font-black tracking-[0.2em] text-white">FORAGE</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all duration-200 hover:rotate-90"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col gap-4 py-8">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <motion.a
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-bold tracking-wider transition-colors relative py-1 block ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span>{item.name}</span>
                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-dot"
                          className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_#ffffff]"
                        />
                      )}
                    </div>
                  </motion.a>
                );
              })}
            </nav>

            {/* CTA in Drawer */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-col gap-4 pt-5 border-t border-white/5"
            >
              <a
                href="#estimator"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3.5 rounded-full bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-zinc-200 active:scale-98 transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
              >
                Launch Estimate
              </a>
              <p className="text-center text-[9px] text-zinc-500 tracking-wider">
                FORAGE CREATIVE STUDIO &copy; 2026
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

