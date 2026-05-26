"use client";

import { useEffect, useRef } from "react";

// Global audio helper class using pure synthetic Web Audio API
class SynthEngine {
  private ctx: AudioContext | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private isMuted: boolean = true;

  constructor() {
    // Only run in client browser
    if (typeof window !== "undefined") {
      // Default to muted state
      (window as any).__AURA_AUDIO_MUTED__ = true;
    }
  }

  private init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    
    // Create master drone nodes (deep triangle synth pads)
    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc2 = this.ctx.createOscillator();
    this.droneGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    this.droneOsc1.type = "sine";
    this.droneOsc1.frequency.value = 55; // Deep A1 base frequency

    this.droneOsc2.type = "triangle";
    this.droneOsc2.frequency.value = 110.5; // Stretched A2 harmonic

    filter.type = "lowpass";
    filter.frequency.value = 180; // Smooth filter sweep

    this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime); // Start silent

    // Connections
    this.droneOsc1.connect(filter);
    this.droneOsc2.connect(filter);
    filter.connect(this.droneGain);
    this.droneGain.connect(this.ctx.destination);

    // Start oscillators
    this.droneOsc1.start();
    this.droneOsc2.start();
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (typeof window !== "undefined") {
      (window as any).__AURA_AUDIO_MUTED__ = mute;
    }

    if (!mute) {
      this.init();
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      
      // Fade in master drone ambient loop slowly (3 seconds transition)
      if (this.droneGain && this.ctx) {
        this.droneGain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 3);
      }
    } else {
      // Fade out master drone loop (0.5 seconds transition)
      if (this.droneGain && this.ctx) {
        this.droneGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
      }
    }
  }

  // Synthesize crisp mechanical micro-chime click
  public playClick() {
    if (this.isMuted || !this.ctx) return;
    if (this.ctx.state === "suspended") return;

    try {
      const time = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1000, time); // Crisp high chime
      osc.frequency.exponentialRampToValueAtTime(600, time + 0.04); // Snap decay

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800, time);

      gain.gain.setValueAtTime(0.015, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04); // Instant decay click

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(time);
      osc.stop(time + 0.05);
    } catch (e) {
      // Audio node failure safety catch
    }
  }

  // Synthesize crisp mechanical micro-chime click specifically for preloader scroll
  public playPreloaderClick() {
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      const time = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1000, time); // Crisp high chime
      osc.frequency.exponentialRampToValueAtTime(600, time + 0.04); // Snap decay

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800, time);

      gain.gain.setValueAtTime(0.015, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04); // Instant decay click

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(time);
      osc.stop(time + 0.05);
    } catch (e) {
      // Audio node failure safety catch
    }
  }
}

// Instantiate global synth engine singleton
export const synth = new SynthEngine();

export default function AudioSystem() {
  const isListeningRef = useRef(false);

  useEffect(() => {
    if (isListeningRef.current) return;
    isListeningRef.current = true;

    // Listen to all mouseover events globally to trigger micro-chimes automatically
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const needsClick = 
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".glass-premium") ||
        target.closest(".glass");

      if (needsClick) {
        synth.playClick();
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return null;
}
