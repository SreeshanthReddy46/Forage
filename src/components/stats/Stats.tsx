"use client";

import { motion } from "framer-motion";
import { Award, Zap, Layers, ShieldCheck } from "lucide-react";

export default function Stats() {
  const statsList = [
    {
      value: "100%",
      label: "Performance Focused",
      desc: "Delivering perfect Lighthouse and Web Vital scores.",
      icon: Zap,
      color: "text-slate-300",
    },
    {
      value: "24/7",
      label: "Code Collaboration",
      desc: "Transparent build updates and code synchronization.",
      icon: Award,
      color: "text-slate-400",
    },
    {
      value: "AI+",
      label: "Assisted Workflows",
      desc: "Leveraging state-of-the-art visual generation chains.",
      icon: Layers,
      color: "text-slate-500",
    },
    {
      value: "TypeScript",
      label: "Safe Architecture",
      desc: "Engineering highly structured type-safe applications.",
      icon: ShieldCheck,
      color: "text-white",
    },
  ];

  return (
    <section className="relative py-24 bg-[#040409] border-t border-b border-white/5 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[30%] bg-gradient-to-r from-primary/5 to-secondary/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="relative overflow-hidden group glass-premium rounded-3xl p-8 hover:translate-y-[-5px] transition-all duration-300"
              >
                {/* Glow outline on hover */}
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-3xl transition-colors duration-300 pointer-events-none" />
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />

                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold tracking-widest text-slate-500 uppercase">
                    0{index + 1}
                  </span>
                </div>

                <div className="mb-2">
                  <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    {stat.value}
                  </h3>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-200 tracking-wider mb-1 uppercase">
                    {stat.label}
                  </h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
