"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  progress: number;
  onSettled: () => void;
};

/**
 * Full-screen loading veil with a large percentage counter.
 * The shown number eases toward real preload progress and only reaches 100
 * once the opening frames, frame 0 decode and fonts are ready; the remaining
 * frames keep streaming in behind the scene while the page is usable.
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

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const target = progRef.current;

      if (display < target) {
        display += (target - display) * (1 - Math.exp(-dt * 11)) + dt * 14;
        if (display > target) display = target;
      }

      let pct = Math.min(99, Math.floor(display));

      if (target >= 100) {
        // Everything needed for the opening screen is ready — land on 100 quickly.
        display = Math.min(100, display + dt * 160);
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
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      <motion.div
        className="loader-inner"
        exit={{ y: -18, opacity: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } }}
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
