"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Stats from "@/components/stats/Stats";
import ShowcaseGrid from "@/components/projects/ShowcaseGrid";
import WorkInProgress from "@/components/projects/WorkInProgress";
import Services from "@/components/services/Services";
import PricingCalculator from "@/components/ui/PricingCalculator";
import About from "@/components/about/About";
import CTASection from "@/components/ui/CTASection";
import Footer from "@/components/footer/Footer";
import InteractiveAurora from "@/components/ui/InteractiveAurora";
import ParallaxBackdrop from "@/components/ui/ParallaxBackdrop";
import AudioSystem from "@/components/ui/AudioSystem";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {/* Immersive page entry preloader sequence */}
      <AnimatePresence mode="wait">
        {!loaded && <Preloader key="preloader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Immersive Code-Synthesized Atmospheric Audio System */}
      <AudioSystem />

      {/* Scroll-driven Parallax Blueprint Backdrop */}
      <ParallaxBackdrop />

      {/* Global Ethereal Mouse-reactive Aurora Background */}
      <InteractiveAurora />

      {/* Glass navigation header */}
      <Navbar loaded={loaded} />

      {/* Structured core pages */}
      <main className="flex flex-col min-h-screen">
        {/* Animated canvas starfield & bold hero headers */}
        <Hero loaded={loaded} />

        {/* Dashboard numerical metrics */}
        <Stats />

        {/* Dynamic catalog filtering showcasing digital & physical assets */}
        <ShowcaseGrid />

        {/* Live development commit and progress logs */}
        <WorkInProgress />

        {/* Services Bento Grid spotlight cards */}
        <Services />

        {/* Drag estimation cost calculator sliders */}
        <PricingCalculator />

        {/* Authentic Studio Philosophy, Vision, and Roadmap */}
        <About />

        {/* Closing conversion nebula call to action */}
        <CTASection />
      </main>

      {/* High-end minimalist footer */}
      <Footer />
    </>
  );
}
