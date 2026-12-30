"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EMAIL, LINKS, NAV } from "@/lib/site";
import { lockScroll, scrollToId, unlockScroll } from "@/lib/scroll";

/* Plain-text header (no background, no badge) + animated glass mobile menu. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const openRef = useRef(open);
  openRef.current = open;
  const btnRef = useRef<HTMLButtonElement | null>(null);

  /* active section underline */
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.45;
      let current = "";
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) current = item.id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    compute();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* scroll lock while the menu is open */
  useEffect(() => {
    if (open) lockScroll("menu");
    else unlockScroll("menu");
    return () => {
      unlockScroll("menu");
    };
  }, [open]);

  /* escape + resize close */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus({ preventScroll: true });
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const navigate = useCallback((id: string) => {
    const wasOpen = openRef.current;
    setOpen(false);
    if (wasOpen) {
      window.setTimeout(() => {
        btnRef.current?.focus({ preventScroll: true });
        scrollToId(id);
      }, 430);
    } else {
      scrollToId(id);
    }
  }, []);

  return (
    <>
      <header className="site-header">
        <a
          href="#top"
          className="wordmark"
          aria-label="Rahul — back to top"
          onClick={(e) => {
            e.preventDefault();
            navigate("top");
          }}
        >
          <b>Rahul</b>
          <span>.</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-active={active === item.id ? "true" : undefined}
              aria-current={active === item.id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={btnRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {open && <MobileMenu key="mobile-menu" onNavigate={navigate} />}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: (id: string) => void }) {
  const firstLink = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 140);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <motion.div
      id="mobile-menu"
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3, ease: "easeIn" } }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <motion.div
        className="mobile-menu-sheet glass"
        initial={{ y: 46, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{
          y: 28,
          opacity: 0,
          scale: 0.985,
          transition: { duration: 0.28, ease: "easeIn" },
        }}
        transition={{ type: "spring", stiffness: 250, damping: 28, mass: 0.95 }}
      >
        <ul className="mobile-menu-links">
          {NAV.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12, transition: { duration: 0.18 } }}
              transition={{
                delay: 0.12 + i * 0.055,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <a
                ref={i === 0 ? firstLink : undefined}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
              >
                <i>0{i + 1}</i>
                {item.label}
              </a>
            </motion.li>
          ))}
        </ul>
        <div className="mobile-menu-foot">
          <a className="mobile-menu-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
