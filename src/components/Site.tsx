"use client";

import { memo, useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import FrameSequence from "@/components/FrameSequence";
import Header from "@/components/Header";
import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

const MemoHeader = memo(Header);

/* Memoised so loader percentage updates never re-render the sections. */
const SiteContent = memo(function SiteContent() {
  return (
    <main id="main" className="page">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Experience />
      <Contact />
    </main>
  );
});

export default function Site() {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const handleProgress = useCallback((pct: number) => {
    setProgress((prev) => (prev === pct ? prev : pct));
  }, []);

  const handleSettled = useCallback(() => {
    setLoaded(true);
    // Reveal the hero + unlock scrolling while the veil fades out over it.
    document.documentElement.dataset.ready = "true";
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("site:ready"));
    });
  }, []);

  return (
    <>
      <SmoothScroll />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Fixed atmosphere: dark base, soft oxblood bloom, giant first name, character canvas */}
      <div className="fx-layer" aria-hidden="true" />
      <div className="fx-glow" aria-hidden="true" />
      <div className="hero-name hero-name--back" aria-hidden="true">
        <span className="hero-name-scroll">
          <span className="hero-name-in">Rahul</span>
        </span>
      </div>
      <FrameSequence onProgress={handleProgress} />
      <div className="fx-vignette" aria-hidden="true" />

      <MemoHeader />
      <SiteContent />

      <AnimatePresence>{!loaded && <Loader progress={progress} onSettled={handleSettled} />}</AnimatePresence>
    </>
  );
}
