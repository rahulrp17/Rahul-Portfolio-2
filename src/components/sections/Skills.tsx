"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SKILL_GROUPS } from "@/lib/site";

const ROWS: { cls: string; words: string[]; filled?: boolean }[] = [
  { cls: "r1", words: ["React.js", "Node.js", "MongoDB", "Express.js", "MySQL", "Redux Toolkit"] },
  { cls: "r2", words: ["JWT Auth", "REST APIs", "Tailwind CSS", "Framer Motion", "Spring Boot", "JavaScript"] },
  { cls: "r3 filled", words: ["MongoDB", "React.js", "Express.js", "Git", "Node.js", "Java", "Vercel"], filled: true },
];

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function Skills() {
  const root = useRef<HTMLElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  /* scroll-driven ticker + console tabs */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".skills-row");
      const [r1, r2, r3] = rows;

      // Outlined names slide sideways at different speeds/directions over the pinned scroll.
      const tl = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      const vw = () => window.innerWidth;
      if (r1) tl.fromTo(r1, { x: 0 }, { x: () => -vw() * 0.45 }, 0);
      if (r2) tl.fromTo(r2, { x: () => -vw() * 0.52 }, { x: () => -vw() * 0.06 }, 0);
      if (r3) tl.fromTo(r3, { x: 0 }, { x: () => -vw() * 0.28 }, 0);

      // Console tabs follow the scroll: one category per slice of the pin.
      const count = SKILL_GROUPS.length;
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.min(
            count - 1,
            Math.max(0, Math.floor(((p - 0.03) / 0.88) * count)),
          );
          setActive((prev) => (prev === idx ? prev : idx));
        },
        onRefresh: (self) => {
          const p = self.progress;
          const idx = Math.min(
            count - 1,
            Math.max(0, Math.floor(((p - 0.03) / 0.88) * count)),
          );
          setActive((prev) => (prev === idx ? prev : idx));
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* keep the active tab visible inside the horizontally scrollable tab strip */
  useEffect(() => {
    const wrap = tabsRef.current;
    if (!wrap) return;
    const btn = wrap.querySelectorAll<HTMLButtonElement>(".skills-tab")[active];
    if (!btn) return;
    const target = btn.offsetLeft - (wrap.clientWidth - btn.offsetWidth) / 2 - 8;
    wrap.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  const group = SKILL_GROUPS[active];

  return (
    <section id="skills" ref={root} className="skills section" aria-label="Skills and tools">
      <div className="skills-pin">
        <div className="skills-stage">
          <div className="corner-meta" style={{ left: 0 }}>
            <span className="idx">02 — Toolkit</span>
            <span className="lbl">Skills</span>
          </div>

          <div className="skills-ticker" aria-hidden="true">
            {ROWS.map((row) => (
              <div key={row.cls} className={`skills-row ${row.cls}`}>
                {[0, 1, 2].flatMap((rep) =>
                  row.words.map((word, i) => (
                    <span
                      key={`${rep}-${i}`}
                      className={row.filled && (rep + i) % 2 === 0 ? "is-on" : undefined}
                    >
                      {word}
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>

          <div className="skills-console-wrap">
            <div className="skills-console glass">
              <div className="skills-tabs" role="tablist" aria-label="Skill categories" ref={tabsRef}>
                {SKILL_GROUPS.map((g, i) => (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    id={`skill-tab-${g.id}`}
                    aria-selected={i === active}
                    aria-controls="skills-panel"
                    className="skills-tab"
                    onClick={() => setActive(i)}
                  >
                    {i === active && (
                      <motion.i
                        layoutId="skills-tab-bg"
                        className="skills-tab-bg"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span>{g.tab}</span>
                  </button>
                ))}
              </div>

              <div
                className="skills-panel"
                id="skills-panel"
                role="tabpanel"
                aria-labelledby={`skill-tab-${group.id}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={group.id}
                    className="skills-panel-inner"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {group.items.map((item) => (
                      <span key={item} className="glass-chip glass-soft">
                        {item}
                      </span>
                    ))}
                  </motion.div>
                </AnimatePresence>
                <span className="skills-empty-note" aria-hidden="true">
                  {pad2(active + 1)} / {pad2(SKILL_GROUPS.length)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
