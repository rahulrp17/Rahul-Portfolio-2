"use client";

import { memo, useEffect, useRef } from "react";
import { FRAME_COUNT, FRAME_RANGE_X } from "@/lib/site";

/*
 * Frame-sequence engine
 * ---------------------
 * - 240 transparent WebP frames (24 fps, native order) preloaded behind the loader.
 * - All frames are fetched once; decoding is windowed around the playhead and runs
 *   ahead of the scroll direction, so memory stays bounded on phones.
 * - Page scroll maps evenly onto frame 0 → frame 239. The playhead eases toward the
 *   scroll target, and each paint crossfades the two neighbouring frames by the
 *   fractional part. A frame that is not decoded yet is never drawn: the last ready
 *   frame is held until the next one is ready.
 * - Cursor X nudges the target by a couple of frames (±2.2) for a subtle turn.
 */

const STACK_ASPECT = 1.15;
const PRELOAD_CONCURRENCY = 8;
const DECODE_CONCURRENCY = 4;
const KEEP_BEHIND = 6;
const KEEP_AHEAD = 16;

type Props = { onProgress: (pct: number) => void };

function FrameSequence({ onProgress }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      onProgressRef.current(100);
      return;
    }

    let disposed = false;
    const N = FRAME_COUNT;
    const timers: number[] = [];

    /* ---------- choose one asset size for the whole page load ---------- */
    const pickSet = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const stack = w / Math.max(1, h) < STACK_ASPECT;
      const needed = stack ? w * dpr : h * dpr * (16 / 9);
      return needed > 1280 ? "1920" : "1280";
    };
    const set = pickSet();
    const url = (i: number) => `/frames/${set}/f${String(i).padStart(4, "0")}.webp`;

    /* ---------- state ---------- */
    const blobs: Array<Blob | null> = new Array(N).fill(null);
    const decoded = new Map<number, ImageBitmap>();
    const pending = new Set<number>();
    const attempts = new Map<number, number>();

    let vw = 0;
    let vh = 0;
    let dpr = 1;
    let dx = 0;
    let dy = 0;
    let dw = 0;
    let dh = 0;

    let cur = 0;
    let lastDrawn = -1;
    let dirty = true;
    let prevRaw = 0;
    let dir: 1 | -1 = 1;
    let nudge = 0;
    let nudgeTarget = 0;
    let lastEnsure = 0;
    let rafId = 0;

    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    const sleep = (ms: number) => new Promise<void>((resolve) => void timers.push(window.setTimeout(resolve, ms)));

    /* ---------- layout: desktop fills height / centred; stacked fills width near top ---------- */
    function layout() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.round(vw * dpr));
      canvas!.height = Math.max(1, Math.round(vh * dpr));

      const stack = vw / Math.max(1, vh) < STACK_ASPECT;
      const rootStyle = document.documentElement.style;
      if (stack) {
        const headerH = vw <= 720 ? 62 : 76;
        const top = Math.round(Math.min(Math.max(headerH + 58, vh * 0.16), vh * 0.2));
        const fullH = (vw * 9) / 16;
        // Phones zoom into the 16:9 frame (a horizontal crop centred on the
        // character, which lives between 15 % and 90 % of the frame width) so
        // the character reads larger. The zoom never grows the frame past the
        // room left above the giant first name and the hero copy.
        let z = 1;
        if (vw <= 720) {
          const tight = vh <= 700;
          const copyBlock = tight ? 144 : 176;
          const nameBlock = 0.86 * 0.405 * vw;
          const maxH = vh - top - copyBlock - nameBlock - 14;
          z = Math.max(1, Math.min(1.34, maxH / fullH));
        }
        dw = vw * z;
        dh = fullH * z;
        dx = z === 1 ? 0 : vw * (0.5 - 0.525 * z);
        dy = top;
        rootStyle.setProperty("--frame-top", `${top}px`);
        rootStyle.setProperty("--frame-bottom", `${Math.round(top + dh)}px`);
      } else {
        dh = vh;
        dw = (vh * 16) / 9;
        dx = (vw - dw) / 2;
        dy = 0;
        rootStyle.setProperty("--frame-top", "0px");
        rootStyle.setProperty("--frame-bottom", "0px");
      }
      dirty = true;
    }

    /* ---------- decode pool ---------- */
    function evict() {
      const base = Math.floor(cur);
      const lo = base - (dir < 0 ? KEEP_AHEAD : KEEP_BEHIND);
      const hi = base + (dir > 0 ? KEEP_AHEAD : KEEP_BEHIND);
      for (const [i, bmp] of decoded) {
        if (i < lo || i > hi) {
          bmp.close();
          decoded.delete(i);
        }
      }
    }

    async function decodeFrame(i: number) {
      if (disposed || i < 0 || i >= N || decoded.has(i) || pending.has(i)) return;
      const blob = blobs[i];
      if (!blob) return;
      pending.add(i);
      try {
        const bmp = await createImageBitmap(blob);
        if (disposed) {
          bmp.close();
          return;
        }
        decoded.set(i, bmp);
        evict();
        // A newly decoded frame may be the one under the playhead — repaint now.
        if (Math.abs(i - cur) <= 1.5) dirty = true;
      } catch {
        const n = (attempts.get(i) ?? 0) + 1;
        attempts.set(i, n);
        if (n <= 2) {
          timers.push(
            window.setTimeout(() => {
              if (!disposed && !pending.has(i) && !decoded.has(i)) void decodeFrame(i);
            }, 220 * n),
          );
        }
      } finally {
        pending.delete(i);
      }
    }

    function ensureDecoded(now: number) {
      if (now - lastEnsure < 45) return;
      lastEnsure = now;
      const base = clamp(Math.floor(cur), 0, N - 1);
      const order: number[] = [base, base + 1];
      if (dir >= 0) {
        for (let d = 2; d <= 15; d++) order.push(base + d);
        for (let d = 1; d <= 4; d++) order.push(base - d);
      } else {
        for (let d = 1; d <= 14; d++) order.push(base - d);
        for (let d = 2; d <= 4; d++) order.push(base + d);
      }
      for (const i of order) {
        if (pending.size >= DECODE_CONCURRENCY) break;
        if (i < 0 || i >= N || decoded.has(i) || pending.has(i) || !blobs[i]) continue;
        void decodeFrame(i);
      }
    }

    /* ---------- paint ---------- */
    function nearestReady(i: number): number {
      for (let d = 0; d < N; d++) {
        if (decoded.has(i - d)) return i - d;
        if (decoded.has(i + d)) return i + d;
      }
      return -1;
    }

    function draw() {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, vw, vh);
      ctx!.imageSmoothingEnabled = true;
      ctx!.imageSmoothingQuality = "high";

      const i0 = clamp(Math.floor(cur), 0, N - 1);
      const frac = clamp(cur - i0, 0, 1);

      // Never draw an unready frame: hold the last ready one.
      let a = i0;
      let b = i0 + 1;
      if (!decoded.has(a)) {
        if (decoded.has(b)) {
          a = b;
          b = b + 1;
        } else {
          a = nearestReady(i0);
          b = a;
        }
      }
      if (a < 0) {
        lastDrawn = cur;
        return;
      }
      if (b >= N) b = a;

      const A = decoded.get(a);
      if (!A) {
        lastDrawn = cur;
        return;
      }
      ctx!.globalAlpha = 1;
      ctx!.drawImage(A, dx, dy, dw, dh);

      // Crossfade neighbours by the fractional amount when the next frame is ready.
      if (b !== a && frac > 0.004) {
        const B = decoded.get(b);
        if (B) {
          ctx!.globalAlpha = frac;
          ctx!.drawImage(B, dx, dy, dw, dh);
        }
      }
      ctx!.globalAlpha = 1;
      lastDrawn = cur;
    }

    /* ---------- preload: fetch every frame, in order, 8 at a time ---------- */
    let loaded = 0;
    let nextIndex = 0;

    async function fetchFrame(i: number) {
      for (let attempt = 0; attempt < 3 && !disposed; attempt++) {
        try {
          const res = await fetch(url(i), { cache: "force-cache" });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const blob = await res.blob();
          if (disposed) return;
          blobs[i] = blob;
          return;
        } catch {
          await sleep(200 + attempt * 300);
        }
      }
      if (!disposed) console.warn(`[frames] frame ${i} could not be loaded`);
    }

    async function worker() {
      while (!disposed) {
        const i = nextIndex++;
        if (i >= N) return;
        await fetchFrame(i);
        if (disposed) return;
        loaded++;
        if (i === 0) void decodeFrame(0);
        // 0–96 % while downloading, the last 4 % reserved for first-frame decode + fonts.
        onProgressRef.current(Math.min(96, Math.round((loaded / N) * 96)));
      }
    }

    void (async () => {
      await Promise.all(Array.from({ length: PRELOAD_CONCURRENCY }, () => worker()));
      if (disposed) return;

      let guard = 0;
      while (!disposed && !decoded.has(0) && guard++ < 800) {
        if (!pending.has(0) && blobs[0]) void decodeFrame(0);
        await sleep(30);
      }
      try {
        await document.fonts.ready;
      } catch {
        /* fonts API unavailable — continue */
      }
      if (disposed) return;
      onProgressRef.current(100);
      for (let i = 1; i <= 5; i++) void decodeFrame(i);
    })();

    /* ---------- main loop ---------- */
    function tick(now: number) {
      if (disposed) return;
      // real elapsed time between frames (clamped so tab-switches never jump)
      if (lastTick > 0) dtActual = Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000));
      lastTick = now;

      nudge += (nudgeTarget - nudge) * (1 - Math.exp(-dtActual * 3.2));

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = clamp(window.scrollY / maxScroll, 0, 1);
      const raw = p * (N - 1);
      const delta = raw - prevRaw;
      if (Math.abs(delta) > 0.01) {
        dir = delta > 0 ? 1 : -1;
        prevRaw = raw;
      }

      const target = clamp(raw + nudge, 0, N - 1);
      const k = 1 - Math.exp(-dtActual * 8.5);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.0008) cur = target;

      ensureDecoded(now);
      if (dirty || Math.abs(cur - lastDrawn) > 0.0004) {
        dirty = false;
        draw();
      }
      rafId = requestAnimationFrame(tick);
    }
    let lastTick = 0;
    let dtActual = 0.016;

    /* ---------- listeners ---------- */
    const onResize = () => layout();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer.matches) return;
      const nx = (e.clientX / Math.max(1, vw)) * 2 - 1;
      nudgeTarget = clamp(nx, -1, 1) * FRAME_RANGE_X;
    };
    const onPointerLeave = () => {
      nudgeTarget = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    layout();
    draw();
    rafId = requestAnimationFrame(tick);

    // Read-only diagnostics for QA tooling.
    const dbg = {
      get cur() {
        return cur;
      },
      get cached() {
        return Array.from(decoded.keys());
      },
      get pending() {
        return pending.size;
      },
      get set() {
        return set;
      },
      get frames() {
        return { vw, vh, dpr, dx, dy, dw, dh };
      },
    };
    (window as unknown as { __fx?: typeof dbg }).__fx = dbg;

    return () => {
      if ((window as unknown as { __fx?: typeof dbg }).__fx === dbg) {
        delete (window as unknown as { __fx?: typeof dbg }).__fx;
      }
      disposed = true;
      cancelAnimationFrame(rafId);
      for (const t of timers) window.clearTimeout(t);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      for (const bmp of decoded.values()) bmp.close();
      decoded.clear();
    };
  }, []);

  return <canvas ref={canvasRef} className="fx-canvas" aria-hidden="true" />;
}

export default memo(FrameSequence);
