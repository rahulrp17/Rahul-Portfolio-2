# R Rahul — Portfolio

Personal portfolio of **R Rahul**, MERN Stack Developer (Trichy, Tamil Nadu, India).

A single-page Next.js site where a 240-frame animated character sequence is bound to the page scroll:
scrolling scrubs the character through every section while its frames are preloaded behind a loader,
decoded ahead of the scroll direction, and crossfaded on a full-screen canvas.

## Tech

- **Next.js 16** (App Router) + React 19 + TypeScript
- **GSAP ScrollTrigger** for scroll choreography (hero, About, Skills, Projects reel, Certifications, Experience, Contact)
- **Lenis** smooth scrolling
- **Framer Motion** for the loader and mobile menu
- **Three.js** (in the dependency set)
- **Canvas 2D** frame-sequence engine (`src/components/FrameSequence.tsx`): 240 WebP frames, windowed decode cache, cursor nudge, even scroll → frame mapping

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Project structure

```
public/
  frames/1280/f0000..f0239.webp   240-frame sequence (phones / small screens)
  frames/1920/f0000..f0239.webp   240-frame sequence (desktop)
  resume.pdf                      downloadable resume
src/
  app/                            layout, page, global styles, fonts
  components/
    FrameSequence.tsx             scroll-driven canvas frame engine
    Header.tsx, Loader.tsx, Site.tsx, SmoothScroll.tsx, ProjectVisuals.tsx, icons.tsx
    sections/                     Hero, About, Skills, Projects, Certifications, Experience, Contact
  lib/                            resume data (site.ts), Lenis + scroll helpers (scroll.ts), GSAP setup (gsap.ts)
```

## Content

All copy, links and numbers come from R Rahul's resume (`src/lib/site.ts`): three deployed projects
(GenZRides, AureliaStay, CraftAI), one internship (Fantasy Solution, Apr 2023 – May 2023),
B.Sc. Computer Science (2021–2024) and a Full Stack Web Development certification (Besant Technologies, 2024).
