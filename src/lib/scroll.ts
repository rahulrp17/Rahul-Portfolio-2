"use client";

import type Lenis from "lenis";

let lenis: Lenis | null = null;
const locks = new Set<string>();

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

/** Multiple systems (loader, mobile menu) can hold a scroll lock independently. */
export function lockScroll(reason: string) {
  locks.add(reason);
  lenis?.stop();
}

export function unlockScroll(reason: string) {
  locks.delete(reason);
  if (locks.size === 0) lenis?.start();
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

/** Smoothly scroll to a section id ("top" scrolls to the hero). */
export function scrollToId(id: string) {
  const top = id === "top" ? 0 : null;
  const el = top === null ? document.getElementById(id) : null;
  if (top === null && !el) return;

  if (lenis) {
    lenis.scrollTo(top === 0 ? 0 : (el as HTMLElement), {
      offset: 0,
      duration: 1.5,
      easing: easeOutQuart,
      force: true,
    });
    return;
  }

  const targetY =
    top === 0 ? 0 : (el as HTMLElement).getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: targetY, behavior: "smooth" });
}
