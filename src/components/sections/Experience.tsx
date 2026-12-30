"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { EXPERIENCE } from "@/lib/site";

const MAP_D =
  "M 24 672 C 150 660 130 560 280 556 C 470 550 450 462 610 462 C 760 462 740 352 890 300";

/* Stacked (portrait) layout: a compact route in the free lane to the right of
   the character, drawing from under the header down to the glass card. The
   lane keeps a fixed 36:100 aspect (CSS aspect-ratio), so the drawing scales
   uniformly and the closing pin (same lane math in CSS) always lands on the
   path end. */
const MAP_D_STACK = "M 30 0 C 30 28 6 30 6 54 C 6 78 24 76 20 100";

/* pin positions as fractions of the 1360 × 760 map viewBox */
const STOPS = [
  { left: "20.59%", top: "73.16%" },
  { left: "44.85%", top: "60.79%" },
  { left: "65.44%", top: "39.47%" },
];

export default function Experience() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const head = el.querySelector<HTMLElement>(".exp-head");
      if (head) {
        gsap.fromTo(
          head,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 72%", toggleActions: "play none none none" },
          },
        );
      }

      const paths = gsap.utils.toArray<SVGPathElement>(".exp-route", el);
      const card = el.querySelector<HTMLElement>(".exp-card");
      const stops = gsap.utils.toArray<HTMLElement>(".exp-stop", el);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          end: "bottom 88%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // the route draws itself (wide + stacked layouts; one is hidden by CSS).
      // Dash length is the path's real user-space length, so the visible stroke
      // is always one contiguous segment (pathLength=1 + non-scaling-stroke
      // renders fragments mid-draw in Chromium).
      paths.forEach((p) => {
        const len = Math.max(1, p.getTotalLength());
        tl.fromTo(
          p,
          { strokeDasharray: `${len}px`, strokeDashoffset: `${len}px` },
          { strokeDashoffset: "0px", duration: 0.72, ease: "none" },
          0,
        );
      });
      // pins light up as the line reaches them
      stops.forEach((stop, i) => {
        tl.fromTo(
          stop,
          { scale: 0.2, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.1, ease: "back.out(2.4)" },
          0.2 + i * 0.22,
        );
      });
      // square glass card rises in
      if (card) {
        tl.fromTo(
          card,
          { y: 46, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.26, ease: "power2.out" },
          0.28,
        );
      }
      tl.to({}, { duration: 0.001 }, 1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={root}
      className="experience section"
      aria-labelledby="exp-title"
    >
      <div className="exp-pin">
        <div className="exp-stage">
          <div className="exp-head">
            <span className="eyebrow">Experience</span>
            <h2 id="exp-title" className="exp-title">
              <span className="l1">Experience</span>
              <span className="l2">Where I&apos;ve worked</span>
            </h2>
          </div>

          <svg
            className="exp-map exp-map--wide"
            viewBox="0 0 1360 760"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="exp-route-grad"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="700"
                x2="1360"
                y2="200"
              >
                <stop offset="0" stopColor="#6e0a12" stopOpacity="0.35" />
                <stop offset="0.45" stopColor="#b3202c" />
                <stop offset="1" stopColor="#ffd9cf" />
              </linearGradient>
            </defs>
            <path className="exp-route-ghost" d={MAP_D} />
            <path className="exp-route" d={MAP_D} />
          </svg>

          <svg
            className="exp-map exp-map--stack"
            viewBox="0 0 36 100"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="exp-route-grad-stack"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2="100"
              >
                <stop offset="0" stopColor="#b3202c" stopOpacity="0" />
                <stop offset="0.22" stopColor="#b3202c" stopOpacity="0.55" />
                <stop offset="0.62" stopColor="#b3202c" />
                <stop offset="1" stopColor="#ffd9cf" />
              </linearGradient>
            </defs>
            <path className="exp-route-ghost" d={MAP_D_STACK} />
            <path className="exp-route exp-route--stack" d={MAP_D_STACK} />
          </svg>

          <div className="exp-stops exp-stops--wide" aria-hidden="true">
            {STOPS.map((s, i) => (
              <span key={i} className="exp-stop" style={s}>
                <i />
              </span>
            ))}
          </div>

          <div className="exp-stops exp-stops--stack" aria-hidden="true">
            <span className="exp-stop exp-stop--stack">
              <i />
            </span>
          </div>

          <div className="exp-card-pos">
            <article className="exp-card glass">
              <span className="exp-when">{EXPERIENCE.when}</span>
              <div>
                <h3 className="exp-role">{EXPERIENCE.role}</h3>
                <div className="exp-org">{EXPERIENCE.org}</div>
              </div>
              <ul className="exp-list">
                {EXPERIENCE.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
