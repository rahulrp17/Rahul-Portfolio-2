"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { EMAIL, LINKS } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";
import {
  IconCheck,
  IconCopy,
  IconDownload,
  IconGithub,
  IconLinkedin,
} from "@/components/icons";

type CopyState = "ok" | "fail" | null;

export default function Contact() {
  const root = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState<CopyState>(null);
  const timer = useRef<number | null>(null);

  /* closing block rises in as the section scrolls into view */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: el, start: "top 60%", toggleActions: "play none none none" },
      });
      tl.from(".contact-title .l1", { y: 56, opacity: 0, duration: 0.95 }, 0)
        .from(".contact-title .l2", { y: 38, opacity: 0, duration: 0.95 }, 0.08)
        .from(".contact-card", { y: 34, opacity: 0, duration: 0.85 }, 0.18)
        .from(".contact-actions .btn", { y: 22, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.28)
        .from(".contact-foot", { opacity: 0, duration: 0.6 }, 0.4);
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const copyEmail = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = EMAIL;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "0";
        ta.style.left = "0";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    setCopied(ok ? "ok" : "fail");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 2400);
  }, []);

  return (
    <section id="contact" ref={root} className="contact section" aria-labelledby="contact-title">
      <div className="contact-pin">
        <div className="contact-stage">
          <div className="contact-kicker">
            <span className="eyebrow">Contact</span>
          </div>

          <h2 id="contact-title" className="contact-title">
            <span className="l1">Let&apos;s work</span>
            <span className="l2">together.</span>
          </h2>

          <div className="contact-card glass" style={{ "--sweep-delay": "0.5s" } as CSSProperties}>
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={copyEmail}
              aria-label="Copy email address to clipboard"
              style={{ minWidth: 140 }}
            >
              <span className="btn-txt">
                {copied === "ok" ? <IconCheck /> : <IconCopy />}
                {copied === "ok" ? "Copied" : "Copy email"}
              </span>
            </button>
          </div>

          <div className="contact-actions">
            <a
              className="btn btn--ghost"
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rahul's GitHub profile (opens in a new tab)"
            >
              <span className="btn-txt">
                <IconGithub />
                GitHub
              </span>
            </a>
            <a
              className="btn btn--ghost"
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rahul's LinkedIn profile (opens in a new tab)"
            >
              <span className="btn-txt">
                <IconLinkedin />
                LinkedIn
              </span>
            </a>
            <a
              className="btn btn--ghost"
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View R Rahul's resume as PDF (opens in a new tab)"
            >
              <span className="btn-txt">
                <IconDownload />
                Resume
              </span>
            </a>
          </div>

          <div className="contact-foot">
            <span>Trichy, Tamil Nadu, India</span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("top");
              }}
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            key="copy-toast"
            className="copy-toast glass"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {copied === "ok"
              ? "Email copied — talk soon."
              : "Could not copy — select the address above."}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
