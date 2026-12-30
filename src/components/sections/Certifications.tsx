"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { CERT } from "@/lib/site";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * 230vh pinned section. The certification card is dealt in from the left,
 * flips over to reveal its back, then flips back to the front while landing
 * in its resting slot beside the character.
 */
export default function Certifications() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".cert-card");
    if (!card) return;

    const apply = (p: number) => {
      const vw = window.innerWidth;
      const desktop = vw > 980;
      const finalX = desktop ? vw * 0.255 : 0;
      const finalY = desktop ? -10 : 0;

      // 1) dealt in from the left, front face up
      const d = easeOutCubic(seg(p, 0.02, 0.42));
      // 2) flip to the back while drifting towards the slot
      const f1 = easeInOutCubic(seg(p, 0.5, 0.68));
      // 3) flip back to the front and settle in the slot
      const f2 = easeInOutCubic(seg(p, 0.74, 0.94));

      const x = -vw * 0.8 * (1 - d) + finalX * (0.3 * f1 + 0.7 * f2);
      const y = -38 * (1 - d) * (1 - d) + finalY * (0.3 * f1 + 0.7 * f2);
      const rotZ = -15 * (1 - d);
      const rotY = 180 * f1 + 180 * f2;
      const z = 70 * Math.sin(Math.PI * f1) + 46 * Math.sin(Math.PI * f2);
      const scale =
        (0.86 + 0.14 * d) *
        (1 - 0.05 * Math.sin(Math.PI * f1) - 0.035 * Math.sin(Math.PI * f2));
      const opacity = seg(p, 0.02, 0.1);

      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${rotZ.toFixed(3)}deg) rotateY(${rotY.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
    };

    const ctx = gsap.context(() => {
      const head = el.querySelector<HTMLElement>(".certs-title");
      if (head) {
        gsap.fromTo(
          head,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 68%", toggleActions: "play none none none" },
          },
        );
      }
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onRefresh: (self) => apply(self.progress),
        onUpdate: (self) => apply(self.progress),
      });
    }, root);

    apply(0);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={root}
      className="certs section"
      aria-labelledby="certs-title"
    >
      <div className="certs-pin">
        <div className="certs-stage">
          <h2 id="certs-title" className="certs-head certs-title">
            <span className="l1">Certifications</span>
            <span className="l2">Full stack, formally certified.</span>
          </h2>

          <div className="certs-deck">
            <article className="cert-card">
              <div className="cert-face glass" style={{ ["--sweep" as string]: "9s" }}>
                <div className="cert-top">
                  <span className="cert-issuer-tag">Certification</span>
                  <span className="cert-year">{CERT.year}</span>
                </div>
                <h3 className="cert-title">
                  Full Stack
                  <br />
                  Web Development
                  <em>{CERT.issuer}</em>
                </h3>
                <div className="cert-rule" />
                <div className="cert-foot">
                  <div>
                    <div className="cert-issuer">
                      {CERT.issuer} <span>· {CERT.year}</span>
                    </div>
                  </div>
                  <div className="cert-seal" aria-hidden="true">
                    FS
                  </div>
                </div>
              </div>

              <div
                className="cert-face back glass"
                aria-hidden="true"
                style={{ ["--sweep" as string]: "9s", ["--sweep-delay" as string]: "1.6s" }}
              >
                <div className="cert-seal">RR</div>
                <div className="cert-back-title">
                  Full Stack
                  <br />
                  Web Development
                </div>
                <div className="cert-back-sub">
                  {CERT.issuer} · {CERT.year}
                </div>
                <div className="cert-back-note">Certified · {CERT.year}</div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
