"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calculator, Check, ArrowRight, Shield, Award, HelpCircle } from "lucide-react";

export default function PricingCalculator() {
  const [screens, setScreens] = useState(5);
  const [luxuryLevel, setLuxuryLevel] = useState("awwwards"); // standard, awwwards, heavenly
  const [features, setFeatures] = useState({
    animations: true,
    canvasParticles: true,
    seoSpeed: true,
  });

  const [totalCost, setTotalCost] = useState(5000);

  useEffect(() => {
    // Basic calculation model
    let baseRate = 800; // per screen
    if (luxuryLevel === "standard") baseRate = 600;
    if (luxuryLevel === "heavenly") baseRate = 1200;

    let cost = screens * baseRate;

    // Feature premiums
    if (features.animations) cost += 1200;
    if (features.canvasParticles) cost += 1500;
    if (features.seoSpeed) cost += 800;

    setTotalCost(cost);
  }, [screens, luxuryLevel, features]);

  const toggleFeature = (key: keyof typeof features) => {
    setFeatures((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="estimator" className="relative py-32 bg-[#040409] border-t border-b border-white/5 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[35%] bg-gradient-to-tr from-secondary/5 to-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
            <Calculator className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">
              TRANSPARENT VALUE MODEL
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">
            BUILD VALUE ESTIMATOR
          </h2>
          <p className="text-slate-400 font-light max-w-xl text-sm leading-relaxed">
            Estimate the investment required for your custom design build. Zero hidden fees. Built for clients who value absolute masterwork quality.
          </p>
        </div>

        {/* Calculator Card Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Left panel: Config */}
          <div className="lg:col-span-7 bg-slate-950/40 border border-white/5 p-8 rounded-3xl backdrop-blur-xl flex flex-col gap-8">
            {/* Screen Slider */}
            <div>
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="font-bold text-white uppercase tracking-wider">Custom Screen Count</span>
                <span className="text-primary font-mono font-bold text-lg">{screens} Screens</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={screens}
                onChange={(e) => setScreens(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                <span>1 Screen (Landing)</span>
                <span>20 Screens (Complex)</span>
              </div>
            </div>

            {/* Luxury Tiers */}
            <div>
              <span className="block text-sm font-bold text-white uppercase tracking-wider mb-4">Aesthetic Luxury Level</span>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "standard", label: "Premium Studio", desc: "Clean & High-end" },
                  { id: "awwwards", label: "Awwwards Elite", desc: "Top 10% Visuals" },
                  { id: "heavenly", label: "Celestial luxury", desc: "Heavenly masterwork" },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setLuxuryLevel(tier.id)}
                    className={`relative p-4 rounded-xl border flex flex-col items-center justify-center text-center transition-all duration-300 ${
                      luxuryLevel === tier.id
                        ? "border-primary bg-primary/5 text-white"
                        : "border-white/5 bg-white/2 hover:border-white/10 text-slate-400"
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider mb-1 block">
                      {tier.label}
                    </span>
                    <span className="text-[9px] text-slate-500 font-light leading-none">
                      {tier.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Micro Interaction Toggles */}
            <div>
              <span className="block text-sm font-bold text-white uppercase tracking-wider mb-4">Ethereal Animations</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "animations", label: "Dynamic Morphing Cursor", desc: "Interactive scroll reveals" },
                  { key: "canvasParticles", label: "Canvas Starfield particles", desc: "Highly interactive 60fps" },
                  { key: "seoSpeed", label: "Speed & Performance pack", desc: "Lighthouse 100 benchmark" },
                ].map((feat) => {
                  const active = features[feat.key as keyof typeof features];
                  return (
                    <button
                      key={feat.key}
                      onClick={() => toggleFeature(feat.key as keyof typeof features)}
                      className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-300 ${
                        active
                          ? "border-secondary bg-secondary/5 text-white"
                          : "border-white/5 bg-white/2 hover:border-white/10 text-slate-400"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                          active ? "border-secondary bg-secondary" : "border-slate-600"
                        }`}
                      >
                        {active && <Check className="w-3 h-3 text-[#020205] stroke-[4]" />}
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider block mb-0.5">
                          {feat.label}
                        </span>
                        <span className="text-[9px] text-slate-500 font-light leading-none">
                          {feat.desc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right panel: Pricing Display */}
          <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-tr from-[#0b0b14] to-[#121222] border border-white/10 rounded-3xl p-8 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.5)] group">
            <div className="electric-current-border" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full pointer-events-none" />
 
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">
                  INVESTMENT OVERVIEW
                </span>
              </div>

              <div className="mb-8">
                <span className="text-xs text-slate-400 font-light uppercase tracking-wider block mb-1">
                  Estimated Pricing
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    ${totalCost.toLocaleString()}
                  </span>
                  <span className="text-slate-500 font-mono text-sm">USD</span>
                </div>
              </div>

              <ul className="flex flex-col gap-4 text-xs font-light text-slate-300 border-t border-white/5 pt-6 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Interactive Responsive Design layout</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Deployment on Vercel &amp; Cloudflare CDN</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Fully editable GitHub source code</span>
                </li>
                <li className="flex items-center gap-2 text-slate-400">
                  <Shield className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>30-days of active visual QA support</span>
                </li>
              </ul>
            </div>

            <a
              href="mailto:design@forage.co?subject=Project Estimate Quote"
              className="w-full text-center py-4 rounded-xl bg-white text-[#020205] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-slate-200 transition-all duration-300"
            >
              Secure This Build Quote
              <ArrowRight className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
