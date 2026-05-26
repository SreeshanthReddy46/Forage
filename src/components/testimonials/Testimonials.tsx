"use client";

import { motion } from "framer-motion";
import { Quote, Sparkles, MessageSquare } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarGlow: string;
  comment: string;
}

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      id: "rev-1",
      name: "Marcus Vance",
      role: "VP of Product",
      company: "LinearFlow",
      avatarGlow: "bg-cyan-500",
      comment: "Working with them was like jumping 5 years into the future. Our platform's speed, animations, and visual polish instantly boosted our signups by 40%. Absolutely flawless execution.",
    },
    {
      id: "rev-2",
      name: "Elena Rostova",
      role: "Creative Director",
      company: "Aura Capital",
      avatarGlow: "bg-purple-500",
      comment: "We needed a website that makes people think we are serious. They designed a celestial masterwork that is smooth as butter and responsive on every screen. Highly, highly recommended.",
    },
    {
      id: "rev-3",
      name: "Devon Saito",
      role: "Founder",
      company: "Nova AI Labs",
      avatarGlow: "bg-blue-500",
      comment: "A custom estimator calculator, floating interactive particle canvas, and ultra-smooth animations—our clients are in awe the second they load our site. The value we received is off the charts.",
    },
    {
      id: "rev-4",
      name: "Sophia Martinez",
      role: "Growth Lead",
      company: "Vesper Global",
      avatarGlow: "bg-rose-500",
      comment: "They do not build typical corporate landing pages. They build premium digital art that generates high-paying leads. If you want to stand out, hire this studio immediately.",
    },
  ];

  // Double the list for infinite looping marquee
  const marqueeList = [...reviews, ...reviews];

  return (
    <section id="testimonials" className="relative py-32 bg-[#020205] overflow-hidden">
      {/* Visual neon light backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">
              CLIENT TESTIMONIALS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">
            WHAT THE VISIONARIES SAY
          </h2>
          <p className="text-slate-400 font-light max-w-xl text-sm leading-relaxed">
            Leading teams trust us to create aesthetic solutions that convert visitors into active believers.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Track */}
      <div className="w-full overflow-hidden relative flex py-4 select-none">
        {/* Shadow overlays on edges to fade text out */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020205] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020205] to-transparent z-10 pointer-events-none" />

        {/* Marquee Track element */}
        <div className="marquee-track hover:[animation-play-state:paused] flex gap-8">
          {marqueeList.map((rev, index) => (
            <div
              key={`${rev.id}-${index}`}
              className="w-[380px] shrink-0 relative overflow-hidden glass-premium rounded-3xl p-8 border border-white/5 flex flex-col justify-between"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-white/5">
                <Quote className="w-12 h-12 stroke-[3]" />
              </div>

              <div className="mb-8">
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                {/* Glow Avatar */}
                <div className={`w-8 h-8 rounded-full ${rev.avatarGlow} opacity-80 flex items-center justify-center text-[#020205] font-black text-xs shadow-[0_0_15px_rgba(255,255,255,0.15)]`}>
                  {rev.name[0]}
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    {rev.name}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                    {rev.role}, {rev.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
