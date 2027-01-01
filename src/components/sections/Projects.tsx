"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { PROJECTS } from "@/lib/site";
import ProjectVisual from "@/components/ProjectVisuals";
import { IconArrowUpRight, IconCode } from "@/components/icons";

type Metrics = {
  vpW: number;
  padX: number;
  gap: number;
  cardW: number;
  maxX: number;
  startShift: number;
  stack: boolean;
};

/**
 * 400vh pinned horizontal reel.
 * Scroll drives the track horizontally while every card tilts in 3D according to
 * its distance from the viewport centre; the cursor adds a small parallax tilt.
 */
export default function Projects() {
  const root = useRef<HTMLElement | null>(null);
  const viewRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = root.current;
    const view = viewRef.current;
    const track = trackRef.current;
    const countEl = countRef.current;
    if (!el || !view || !track || !countEl) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".project-card"));
    if (cards.length === 0) return;

    const ptr = { x: 0, y: 0 };
    let progress = 0;
    let lastIndex = -1;
    let M: Metrics = {
      vpW: view.clientWidth || window.innerWidth,
      padX: 0,
      gap: 0,
      cardW: 320,
      maxX: 0,
      startShift: 0,
      stack: false,
    };

    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const vpW = view.clientWidth || vw;
      const cs = getComputedStyle(track);
      const padX = parseFloat(cs.paddingLeft) || 0;
      const gap = parseFloat(cs.columnGap || cs.gap) || 0;
      const cardW = cards[0].offsetWidth || 320;
      const maxX = Math.max(0, track.scrollWidth - vpW);
      const stack = vw / Math.max(1, vh) < 1.15;
      const startShift = stack ? 0 : Math.min(vw * 0.2, 250);
      M = { vpW, padX, gap, cardW, maxX, startShift, stack };
    };

    const apply = (p: number) => {
      // Portrait/stacked phones: hold the first card fully on screen for the
      // opening stretch of the pin and the last card for the closing stretch,
      // so the reel never greets the reader with a half-cut card.
      let f = p;
      if (M.stack) {
        const hold = 0.14;
        f = Math.max(0, Math.min(1, (p - hold) / (1 - hold * 2)));
      }
      const x = M.startShift - f * (M.maxX + M.startShift);
      gsap.set(track, { x });

      const centre = M.vpW / 2;
      const angMax = M.stack ? 6.5 : 12.5;
      let best = 0;
      let bestD = Number.POSITIVE_INFINITY;

      for (const [i, card] of cards.entries()) {
        const c = M.padX + i * (M.cardW + M.gap) + M.cardW / 2 + x;
        const d = c - centre;
        const delta = Math.max(-1.4, Math.min(1.4, d / (M.vpW * 0.52)));
        const ry = -delta * angMax + ptr.x * 3;
        const rx = -ptr.y * 2.2;
        // Off-centre cards come slightly toward the viewer (positive z). A
        // negative z would sink them behind the track plane under the shared
        // perspective and make their links untappable on phones.
        const tz = 18 + Math.abs(delta) * 42;
        gsap.set(card, {
          rotationY: ry,
          rotationX: rx,
          z: tz,
          transformOrigin: "50% 50%",
        });
        const ad = Math.abs(d);
        if (ad < bestD) {
          bestD = ad;
          best = i;
        }
      }

      // On wide viewports the third card slides into view without ever becoming
      // the centre card, so hand it the counter for the final stretch of the reel.
      const shown = !M.stack && p >= 0.7 ? cards.length - 1 : best;
      if (shown !== lastIndex) {
        lastIndex = shown;
        countEl.textContent = String(shown + 1).padStart(2, "0");
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          measure();
          progress = self.progress;
          apply(progress);
        },
        onUpdate: (self) => {
          progress = self.progress;
          apply(progress);
        },
      });
    }, root);

    measure();
    apply(0);

    let pmRaf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      ptr.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1));
      ptr.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1));
      if (!pmRaf) {
        pmRaf = requestAnimationFrame(() => {
          pmRaf = 0;
          apply(progress);
        });
      }
    };
    const onLeave = () => {
      ptr.x = 0;
      ptr.y = 0;
      apply(progress);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      if (pmRaf) cancelAnimationFrame(pmRaf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section id="projects" ref={root} className="projects section" aria-labelledby="projects-title">
      <div className="projects-pin">
        <div className="projects-head">
          <div>
            <span className="section-tag">
              <i />
              Projects
            </span>
            <h2 id="projects-title" className="projects-title">
              <span className="l1">Selected work</span>
              <span className="l2">Three deployed platforms.</span>
            </h2>
          </div>
          <div className="projects-count" aria-hidden="true">
            <b ref={countRef}>01</b> / 03
          </div>
        </div>

        <div className="projects-viewport" ref={viewRef}>
          <div className="projects-track" ref={trackRef}>
            {PROJECTS.map((p, i) => (
              <article
                key={p.id}
                className="project-card glass"
                style={
                  {
                    "--sweep": "10s",
                    "--sweep-delay": `${i * 1.4}s`,
                  } as CSSProperties
                }
              >
                <div className="project-visual">
                  <div className="project-visual-inner">
                    <ProjectVisual kind={p.visual} />
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-date">{p.date}</span>
                    <span className="project-index">
                      {p.index} / 03
                    </span>
                  </div>
                  <h3 className="project-name">{p.name}</h3>
                  <p className="project-sub">{p.sub}</p>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-stack">
                    {p.stack.map((tech) => (
                      <span key={tech} className="glass-chip glass-soft">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a
                      className="btn btn--primary"
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${p.name} source code on GitHub`}
                    >
                      <span className="btn-txt">
                        <IconCode />
                        View code
                      </span>
                    </a>
                    <a
                      className="btn btn--ghost"
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open the live ${p.name} site`}
                    >
                      <span className="btn-txt">
                        Live
                        <IconArrowUpRight />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
