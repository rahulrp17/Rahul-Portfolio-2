"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { EXPERIENCE } from "@/lib/site";

const MAP_D =
  "M 24 672 C 150 660 130 560 280 556 C 470 550 450 462 610 462 C 760 462 740 352 890 300";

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

      const path = el.querySelector<SVGPathElement>(".exp-route");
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

      // the route draws itself
      if (path) {
        tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.72 }, 0);
      }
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
            className="exp-map"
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
            <path className="exp-route" d={MAP_D} pathLength={1} />
          </svg>

          <div className="exp-stops" aria-hidden="true">
            {STOPS.map((s, i) => (
              <span key={i} className="exp-stop" style={s}>
                <i />
              </span>
            ))}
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
