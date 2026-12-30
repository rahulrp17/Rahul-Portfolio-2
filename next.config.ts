import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

// Refresh the streamable frame packs (public/frames/packs + index.json) before
// Next collects the public folder. Safe to run on every start: unchanged sets
// are reused. If it fails, the canvas engine falls back to per-frame loading.
try {
  const script = path.join(process.cwd(), "scripts", "build-frame-packs.mjs");
  if (fs.existsSync(script)) {
    execFileSync(process.execPath, [script], { stdio: "inherit" });
  }
} catch (err) {
  console.warn("[frames-pack] could not build packs; per-frame fallback will be used.", err);
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["framer-motion", "gsap"],
  },
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      // Content-hashed pack: safe to cache forever.
      { source: "/frames/packs/:path*", headers: immutable },
      // Original frame files (fallback + direct links).
      { source: "/frames/1280/:path*", headers: immutable },
      { source: "/frames/1920/:path*", headers: immutable },
      // Small pointer to the current pack names: always revalidate.
      {
        source: "/frames/index.json",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;
