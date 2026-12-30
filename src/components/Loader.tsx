"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  progress: number;
  onSettled: () => void;
};

/**
 * Full-screen loading veil with a large percentage counter.
 * The shown number eases toward the real preload progress and only reaches 100
 * once the sequence reports that every frame + frame 0 decode + fonts are ready.
 */
export default function Loader({ progress, onSettled }: Props) {
  const [shown, setShown] = useState(0);
  const progRef = useRef(progress);
  progRef.current = progress;
  const settledRef = useRef(onSettled);
  settledRef.current = onSettled;

  useEffect(() => {
    let raf = 0;
    let display = 0;
    let done = false;
    let last = performance.now();
    const start = last;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const target = progRef.current;

      if (display < target) {
        display += (target - display) * (1 - Math.exp(-dt * 4.2)) + dt * 1.5;
        if (display > target) display = target;
      }

      let pct = Math.min(99, Math.floor(display));

      if (target >= 100 && now - start > 900) {
        // Everything is ready — let the counter finish at a steady pace.
        display = Math.min(100, display + dt * 48);
        pct = Math.floor(display);
        if (display >= 99.999) {
          if (!done) {
            done = true;
            setShown(100);
            raf = requestAnimationFrame(() => settledRef.current());
          }
          return;
        }
      }

      setShown((s) => (s === pct ? s : pct));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      aria-label={`Loading ${shown} percent`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: "easeInOut" } }}
    >
      <motion.div
        className="loader-inner"
        exit={{ y: -22, opacity: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
      >
        <div className="loader-pct" aria-hidden="true">
          {String(shown).padStart(2, "0")}
          <small>%</small>
        </div>
        <div className="loader-name">R Rahul — MERN Stack Developer</div>
        <div className="loader-bar" aria-hidden="true">
          <i style={{ "--p": Math.min(1, shown / 100) } as React.CSSProperties} />
        </div>
        <div className="loader-note">
          {shown >= 100 ? "Ready" : "Loading frames"}
        </div>
      </motion.div>
    </motion.div>
  );
}
