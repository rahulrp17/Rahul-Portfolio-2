"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";
import { IconArrow } from "@/components/icons";

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      // The giant first name lives in its own fixed layer behind the canvas.
      const name = document.querySelector<HTMLElement>(".hero-name-scroll");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
      // The hero section is 170vh tall, so About starts sliding in at 70vh of scroll.
      // Both the giant name and the copy are gone before About reaches mid-screen.
      if (name) {
        tl.to(name, { yPercent: -3, scale: 1.02, ease: "none", duration: 0.3 }, 0)
          .to(name, { opacity: 0, yPercent: -12, scale: 1.08, ease: "none", duration: 0.3 }, 0.3);
      } else {
        tl.to({}, { duration: 1 }, 0);
      }
      // Hero copy lifts away as About slides in over the pinned hero.
      tl.to(".hero-top", { y: -26, opacity: 0, ease: "none", duration: 0.22 }, 0.5)
        .to(".hero-bottom", { y: 18, opacity: 0, ease: "none", duration: 0.22 }, 0.5)
        // normalise the scrubbed timeline to exactly 1s so positions = scroll progress
        .to({}, { duration: 0.001 }, 1);
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="hero section" aria-label="Introduction">
      <div className="hero-pin">
        <div className="hero-copy">
          <div className="hero-top">
            <div className="hero-fullname">
              <span className="fn">
                R Rahul
                <em>MERN Stack Developer</em>
              </span>
              <span className="hero-role">Trichy, Tamil Nadu, India</span>
            </div>
            <span className="hero-avail">
              <i aria-hidden="true" />
              Open to entry-level roles
            </span>
          </div>

          <div className="hero-bottom">
            <p className="hero-line">
              I build responsive, full-stack web apps with{" "}
              <strong>MongoDB, Express.js, React.js and Node.js</strong> — three
              deployed projects so far.
            </p>
            <div className="hero-cta-wrap">
              <a
                className="btn btn--primary btn--lg"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("projects");
                }}
              >
                <span className="btn-txt">
                  View work
                  <IconArrow />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
