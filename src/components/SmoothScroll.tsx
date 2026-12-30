"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { lockScroll, registerLenis, unlockScroll } from "@/lib/scroll";

/**
 * Lenis (smooth scroll) + GSAP ScrollTrigger on one shared ticker.
 * Scrolling stays locked until the frame sequence reports "site:ready".
 */
export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      anchors: false,
      autoResize: true,
    });
    registerLenis(lenis);

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onLenisScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    lockScroll("loader");
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });

    const onReady = () => {
      ScrollTrigger.refresh();
      unlockScroll("loader");
    };
    window.addEventListener("site:ready", onReady);

    return () => {
      window.removeEventListener("site:ready", onReady);
      gsap.ticker.remove(raf);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  return null;
}
