// Packs each frame set into a few streamable chunks so the browser downloads
// 240 frames in 6 requests (instead of 240) and can cache every chunk.
//
// Chunk layout (little-endian):
//   bytes 0..3    ASCII "RHFP"
//   byte  4       version (2)
//   bytes 5..7    reserved (0)
//   bytes 8..11   first frame index (uint32)
//   bytes 12..15  frame count in this chunk (uint32)
//   bytes 16..    frame sizes (uint32 * count), then the concatenated WebP frames
//
// Output:
//   public/frames/packs/<set>-<contentHash>-<chunk>.bin  (immutable, cached for a year)
//   public/frames/index.json                             (set -> chunk URLs)
//
// The script is idempotent: unchanged inputs reuse the existing chunks.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FRAMES_DIR = path.join(ROOT, "public", "frames");
const OUT_DIR = path.join(FRAMES_DIR, "packs");
const INDEX_FILE = path.join(FRAMES_DIR, "index.json");
const SETS = ["1280", "1920"];
const FRAME_COUNT = 240;
const CHUNK_FRAMES = 40;
const VERSION = 2;
const HEADER_BASE = 16;

function fail(message) {
  throw new Error(`[frames-pack] ${message}`);
}

function writeAtomic(dest, data) {
  const tmp = `${dest}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, data);
  if (fs.existsSync(dest)) fs.rmSync(dest, { force: true });
  fs.renameSync(tmp, dest);
}

function buildSet(set) {
  const dir = path.join(FRAMES_DIR, set);
  const frames = [];
  const hash = crypto.createHash("sha256");
  hash.update(`RHFP:${VERSION}:${set}:${FRAME_COUNT}:`);

  for (let i = 0; i < FRAME_COUNT; i++) {
    const file = path.join(dir, `f${String(i).padStart(4, "0")}.webp`);
    if (!fs.existsSync(file)) fail(`missing frame ${file}`);
    const buf = fs.readFileSync(file);
    if (buf.length === 0) fail(`empty frame ${file}`);
    frames.push(buf);
    const len = Buffer.alloc(4);
    len.writeUInt32LE(buf.length, 0);
    hash.update(len);
    hash.update(buf);
  }

  const digest = hash.digest("hex").slice(0, 12);
  const chunks = [];
  const names = [];
  let total = 0;

  for (let first = 0, ci = 0; first < FRAME_COUNT; first += CHUNK_FRAMES, ci++) {
    const count = Math.min(CHUNK_FRAMES, FRAME_COUNT - first);
    const parts = frames.slice(first, first + count);
    const headerLen = HEADER_BASE + count * 4;
    let chunkBytes = headerLen;
    for (const p of parts) chunkBytes += p.length;

    const fileName = `${set}-${digest}-${ci}.bin`;
    const dest = path.join(OUT_DIR, fileName);
    if (!(fs.existsSync(dest) && fs.statSync(dest).size === chunkBytes)) {
      const header = Buffer.alloc(headerLen);
      header.write("RHFP", 0, "ascii");
      header.writeUInt8(VERSION, 4);
      header.writeUInt32LE(first, 8);
      header.writeUInt32LE(count, 12);
      for (let i = 0; i < count; i++) header.writeUInt32LE(parts[i].length, HEADER_BASE + i * 4);
      writeAtomic(dest, Buffer.concat([header, ...parts]));
    }

    names.push(fileName);
    chunks.push({ src: `/frames/packs/${fileName}`, first, frames: count, bytes: chunkBytes, header: headerLen });
    total += chunkBytes;
  }

  return { names, entry: { bytes: total, chunks } };
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const sets = {};
const keep = new Set();
for (const set of SETS) {
  const { names, entry } = buildSet(set);
  sets[set] = entry;
  for (const n of names) keep.add(n);
}

// Drop packs left over from older frame content / packing layouts.
for (const name of fs.readdirSync(OUT_DIR)) {
  if (name.endsWith(".tmp")) {
    fs.rmSync(path.join(OUT_DIR, name), { force: true });
  } else if (name.endsWith(".bin") && !keep.has(name)) {
    fs.rmSync(path.join(OUT_DIR, name), { force: true });
  }
}

const index = { version: VERSION, frameCount: FRAME_COUNT, chunkFrames: CHUNK_FRAMES, sets };
const serialized = `${JSON.stringify(index, null, 2)}\n`;
let previous = "";
try {
  previous = fs.readFileSync(INDEX_FILE, "utf8");
} catch {
  /* first run */
}
if (previous !== serialized) writeAtomic(INDEX_FILE, serialized);

console.log(
  `[frames-pack] ${SETS.map((s) => `${s}: ${sets[s].chunks.length} chunks, ${(sets[s].bytes / 1048576).toFixed(2)} MB`).join(" | ")}`,
);
