"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Compass } from "lucide-react";
import { useState } from "react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
    }, 2000);
  };

  return (
    <section className="relative py-32 bg-[#020205] overflow-hidden flex items-center justify-center">
      {/* Heavy space auroras and nebula lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] rounded-full bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/5 blur-[150px] pointer-events-none" />

      {/* Star Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 md:px-12 text-center z-10">
        {/* Sparkle badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 shadow-[0_0_15px_rgba(168,85,247,0.15)] animate-pulse"
        >
          <Sparkles className="w-3.5 h-3.5 text-secondary" />
          <span className="text-xs font-semibold tracking-widest text-slate-300 uppercase">
            SECURE YOUR CYBER SPOTLIGHT
          </span>
        </motion.div>

        {/* Massive Headline */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-none mb-8 max-w-4xl mx-auto">
          READY TO CREATE <br />
          <span className="bg-gradient-to-r from-primary via-white to-secondary bg-clip-text text-transparent">
            SOMETHING DIVINE?
          </span>
        </h2>

        <p className="text-slate-400 font-light text-sm sm:text-base md:text-lg max-w-xl mx-auto tracking-wide mb-12 leading-relaxed">
          Join premium clients who bypass standard cookie-cutter layouts. Launch a high-converting masterpiece designed to impress instantly.
        </p>

        {/* Email Lead Capture */}
        <div className="max-w-md mx-auto relative z-20">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 p-2 bg-slate-950/60 border border-white/10 rounded-2xl backdrop-blur-md"
          >
            <input
              type="email"
              placeholder="Enter your professional email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-transparent px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              disabled={submitted}
              className="px-6 py-3 rounded-xl bg-white text-[#020205] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:bg-slate-200 duration-300 disabled:bg-slate-500 disabled:text-white"
            >
              {submitted ? "Spotlight Booked!" : "Request Access"}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
          {submitted && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="block text-[10px] text-primary font-bold uppercase tracking-widest mt-4 text-center"
            >
              Thank you! Our studio lead developer will reach out shortly.
            </motion.span>
          )}
        </div>
      </div>
    </section>
  );
}
