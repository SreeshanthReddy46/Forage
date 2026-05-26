"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { synth } from "@/components/ui/AudioSystem";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  // Only used for the number display — updated ~10fps to avoid render spam
  const [displayCount, setDisplayCount] = useState(0);

  // Refs hold the true animated values — no React re-renders per frame
  const waveGroupRef = useRef<SVGGElement>(null);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const frameRef = useRef<number>(0);
  const lastDisplayRef = useRef(0);
  const lastPlayedRef = useRef(0);
  const lastTouchYRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Lock scrolling and pause Lenis while preloader is active
  useEffect(() => {
    (window as any).__PRELOADER_ACTIVE__ = true;
    (window as any).lenis?.stop();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      (window as any).__PRELOADER_ACTIVE__ = false;
      (window as any).lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  // Core animation loop — runs entirely outside React state
  useEffect(() => {
    const WAVE_TOP = 175;    // y position when 0% full (wave above visible area)
    const WAVE_RANGE = 160;  // total distance the wave travels downward

    const tick = () => {
      // Smooth LERP chase — lower factor = silkier motion
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.01) {
        currentRef.current += diff * 0.06;
      } else {
        currentRef.current = targetRef.current;
      }

      const progress = currentRef.current; // 0–100
      const waveY = WAVE_TOP - (progress / 100) * WAVE_RANGE;

      // Move the wave group directly via DOM — no React re-render
      if (waveGroupRef.current) {
        waveGroupRef.current.style.transform = `translateY(${waveY}px)`;
      }

      // Update the number display only when the integer changes
      const rounded = Math.max(0, Math.min(100, Math.floor(progress)));
      if (rounded !== lastDisplayRef.current) {
        lastDisplayRef.current = rounded;
        setDisplayCount(rounded);

        // Audio tick
        if (rounded !== lastPlayedRef.current) {
          lastPlayedRef.current = rounded;
          synth.playPreloaderClick();
        }

        // Done
        if (rounded >= 100) {
          onCompleteRef.current();
          return;
        }
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  // Scroll and touch handlers — scroll down = decrease, scroll up = increase
  useEffect(() => {
    const adjust = (delta: number) => {
      targetRef.current = Math.max(0, Math.min(targetRef.current + delta, 100));
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY === 0) return;

      // deltaY > 0 = scroll down = fill UP (increase)
      // deltaY < 0 = scroll up = drain DOWN (decrease)
      const normalized = e.deltaY / Math.abs(e.deltaY); // +1 or -1
      const magnitude = Math.min(Math.abs(e.deltaY) / 30, 4); // gentler scaling
      adjust(normalized * magnitude);
    };

    const onTouchStart = (e: TouchEvent) => {
      lastTouchYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (lastTouchYRef.current === null) return;

      // Swipe up (finger moves up, clientY decreases) = increase
      // Swipe down (finger moves down, clientY increases) = decrease
      const rawDelta = lastTouchYRef.current - e.touches[0].clientY;
      if (Math.abs(rawDelta) > 2) {
        const magnitude = Math.min(Math.abs(rawDelta) / 10, 4);
        adjust(rawDelta > 0 ? magnitude : -magnitude);
      }
      lastTouchYRef.current = e.touches[0].clientY;
    };

    const onTouchEnd = () => { lastTouchYRef.current = null; };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-50 bg-[#000000] flex flex-col justify-center items-center p-6 select-none overflow-hidden border-b border-white/5"
    >
      {/* Water-fill typography */}
      <div className="relative w-full max-w-[1100px] aspect-[4/1] flex justify-center items-center">
        <svg
          viewBox="0 0 1000 210"
          className="w-full h-full select-none overflow-visible"
        >
          <defs>
            {/* Clip path shaped like the word FORAGE */}
            <clipPath id="forage-text-clip">
              <text
                x="500"
                y="170"
                textAnchor="middle"
                fontSize="195"
                fontWeight="900"
                letterSpacing="0.1em"
                fontFamily="var(--font-sans), Inter, sans-serif"
              >
                FORAGE
              </text>
            </clipPath>
          </defs>

          {/* Ghost outline of the text */}
          <text
            x="500"
            y="170"
            textAnchor="middle"
            fontSize="195"
            fontWeight="900"
            letterSpacing="0.1em"
            fontFamily="var(--font-sans), Inter, sans-serif"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1.2"
            className="select-none"
          >
            FORAGE
          </text>

          {/* Wave fill clipped to the letters */}
          <g clipPath="url(#forage-text-clip)">
            {/*
              This <g> is moved directly via DOM (waveGroupRef.style.transform)
              — completely bypasses React and framer-motion for zero-lag animation
            */}
            <g ref={waveGroupRef} style={{ transform: "translateY(175px)", willChange: "transform" }}>
              {/* Back wave — translucent, drifts slowly */}
              <path
                d="M 0 0 C 112 -14, 112 -14, 225 0 C 337 14, 337 14, 450 0 C 562 -14, 562 -14, 675 0 C 787 14, 787 14, 900 0 C 1012 -14, 1012 -14, 1125 0 C 1237 14, 1237 14, 1350 0 C 1462 -14, 1462 -14, 1575 0 C 1687 14, 1687 14, 1800 0 L 1800 400 L 0 400 Z"
                fill="rgba(255,255,255,0.30)"
                className="animate-wave-slow"
              />
              {/* Front wave — solid white, moves faster in opposite direction */}
              <path
                d="M 0 0 C 112 -9, 112 -9, 225 0 C 337 9, 337 9, 450 0 C 562 -9, 562 -9, 675 0 C 787 9, 787 9, 900 0 C 1012 -9, 1012 -9, 1125 0 C 1237 9, 1237 9, 1350 0 C 1462 -9, 1462 -9, 1575 0 C 1687 9, 1687 9, 1800 0 L 1800 400 L 0 400 Z"
                fill="#ffffff"
                className="animate-wave-fast"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Countdown — larger and clearer */}
      <div className="mt-10 font-mono tracking-[0.3em] text-white/30 uppercase select-none flex items-center gap-2">
        <span className="text-white font-bold text-sm tabular-nums">
          {displayCount.toString().padStart(2, "0")}
        </span>
        <span className="text-white/20 text-sm">/</span>
        <span className="text-sm">100</span>
      </div>

      {/* Scroll hint */}
      <p className="mt-4 font-mono text-[10px] tracking-[0.4em] text-white/20 uppercase select-none">
        scroll to load
      </p>
    </motion.div>
  );
}
