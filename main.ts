// Runner for the news-image-20261204 entry (v3 full-day edition).
//
// The artwork ships pre-rendered as entry.png next to this file. This
// script validates that PNG (signature, IHDR dimensions, size cap) and
// copies its exact bytes into the output directory. It uses only the
// Node standard library and writes identical bytes on every run.

import {
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1024 * 1024; // 1 MiB cap

const here = dirname(fileURLToPath(import.meta.url));
const sourcePng = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPng = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`news-image-20261204: ${message}`);
  process.exit(1);
}

// --- read and validate the bundled artwork -------------------------------
let png: Buffer;
try {
  png = readFileSync(sourcePng);
} catch {
  fail(`cannot read bundled artwork at ${sourcePng}`);
}

if (png.length === 0) fail("bundled artwork is empty");
if (png.length > MAX_BYTES) {
  fail(`artwork is ${png.length} bytes, over the 1 MiB cap`);
}

const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (png[i] !== signature[i]) fail("artwork is not a PNG (bad signature)");
}

// IHDR is the first chunk: 4-byte length, "IHDR", then width/height.
if (png.length < 33) fail("artwork is too short to hold an IHDR chunk");
const ihdrType = png.toString("ascii", 12, 16);
if (ihdrType !== "IHDR") fail(`first chunk is ${ihdrType}, expected IHDR`);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`artwork is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

// Walk every chunk: each declared length must fit inside the file, and
// the stream must end with IEND exactly at the final byte. This catches
// a truncated or corrupted artwork that a header check alone would pass.
let offset = 8;
let sawIend = false;
while (offset < png.length) {
  if (offset + 12 > png.length) fail("artwork ends inside a chunk header");
  const chunkLength = png.readUInt32BE(offset);
  const chunkType = png.toString("ascii", offset + 4, offset + 8);
  const chunkEnd = offset + 12 + chunkLength;
  if (chunkEnd > png.length) {
    fail(`chunk ${chunkType} overruns the end of the artwork`);
  }
  if (chunkType === "IEND") {
    if (chunkEnd !== png.length) fail("bytes follow the IEND chunk");
    sawIend = true;
  }
  offset = chunkEnd;
}
if (!sawIend) fail("artwork has no IEND chunk");

// --- publish the exact bytes ----------------------------------------------
// Create the output directory if needed. It is never removed: on the
// grader it may be a mounted volume, where removing it would throw.
// Publish through a scratch file in the same directory, then rename it
// into place, so an interrupted run cannot leave a half-written PNG.
mkdirSync(outDir, { recursive: true });
const scratchPng = join(outDir, ".entry.png.tmp");
try {
  writeFileSync(scratchPng, png);
  renameSync(scratchPng, targetPng);
} catch (err) {
  rmSync(scratchPng, { force: true });
  fail(`could not publish artwork: ${err instanceof Error ? err.message : err}`);
}

// Read the published file back and compare it byte for byte.
const published = readFileSync(targetPng);
if (published.length !== png.length || !published.equals(png)) {
  fail("published artwork does not match the bundled bytes");
}
const written = published.length;

console.log(
  `news-image-20261204: wrote ${targetPng} (${written} bytes, ${width}x${height})`,
);
