"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ABOUT_STATEMENT, STATS } from "@/lib/site";

const LINE_1 = ABOUT_STATEMENT.filter((w) => w.cls !== "line2");
const LINE_2 = ABOUT_STATEMENT.filter((w) => w.cls === "line2");

export default function About() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".about-statement .w");
      const strip = el.querySelector<HTMLElement>(".about-strip");
      const nums = gsap.utils.toArray<HTMLElement>("[data-count]", el);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      // 1) statement lights up word by word
      const n = Math.max(1, words.length);
      tl.to(
        words,
        { opacity: 1, duration: 0.2, stagger: 0.52 / Math.max(1, n - 1) },
        0.05,
      );

      // 2) one glass strip arrives, counters count up
      if (strip) {
        tl.fromTo(
          strip,
          { y: 46, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.14, ease: "power2.out" },
          0.74,
        );
      }
      nums.forEach((num, i) => {
        const end = Number(num.dataset.count || "0");
        const obj = { v: 0 };
        tl.to(
          obj,
          {
            v: end,
            duration: 0.2,
            ease: "power2.out",
            onStart: () => {
              num.textContent = "0";
            },
            onUpdate: () => {
              num.textContent = String(Math.round(obj.v));
            },
          },
          0.78 + i * 0.02,
        );
      });

      // normalise the scrubbed timeline to exactly 0 → 1
      tl.to({}, { duration: 0.001 }, 1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="about section" aria-labelledby="about-title">
      <div className="about-pin">
        <div className="about-stage">
          <div className="about-kicker">
            <span className="eyebrow">About</span>
          </div>

          <p className="about-statement" id="about-title">
            <span className="about-line">
              {LINE_1.map((w, i) => (
                <Fragment key={i}>
                  <span className={`w ${w.cls ?? ""}`}>{w.t}</span>
                  {i < LINE_1.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>{" "}
            <span className="about-line">
              {LINE_2.map((w, i) => (
                <Fragment key={i}>
                  <span className="w line2">{w.t}</span>
                  {i < LINE_2.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          </p>

          <div className="about-strip-pos">
            <div className="about-strip glass">
              {STATS.map((s) => (
                <div key={s.cap}>
                  <div className="num">
                    <span data-count={s.value}>0</span>
                  </div>
                  <div className="cap">{s.cap}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
