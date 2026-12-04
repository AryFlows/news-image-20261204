// Frost Front Page — 4 December 2026 edition.
// The newspaper page is rendered ahead of time and shipped beside this
// file as entry.png. All this program does is place a copy of that page
// where the grader looks for it, so every run produces the same bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pageSource = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const pageTarget = join(outDir, "entry.png");

// Competition limits for the finished page.
const MAX_BYTES = 1024 * 1024;
const PAGE_EDGE = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`frost-front-page: ${message}`);
  process.exit(1);
}

if (!existsSync(pageSource)) {
  fail(`missing page image at ${pageSource} — entry.png must ship beside main.ts`);
}

// Self-check the shipped page before copying: real PNG, square 1024x1024,
// and inside the 1 MiB ceiling. Width/height sit in the IHDR chunk.
const head = readFileSync(pageSource).subarray(0, 24);
const isPng = PNG_SIGNATURE.every((byte, i) => head[i] === byte);
if (!isPng) {
  fail(`${pageSource} does not start with a PNG signature`);
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width !== PAGE_EDGE || height !== PAGE_EDGE) {
  fail(`page is ${width}x${height}, expected ${PAGE_EDGE}x${PAGE_EDGE}`);
}
const sourceBytes = statSync(pageSource).size;
if (sourceBytes > MAX_BYTES) {
  fail(`page is ${sourceBytes} bytes, over the ${MAX_BYTES}-byte limit`);
}

// Create the output folder if needed, then copy. The folder itself is
// never deleted: in the grader it is a mounted volume.
mkdirSync(outDir, { recursive: true });
copyFileSync(pageSource, pageTarget);

const written = statSync(pageTarget).size;
if (written !== sourceBytes) {
  fail(`copy mismatch: wrote ${written} bytes, source has ${sourceBytes}`);
}
console.error(
  `frost-front-page: wrote ${pageTarget} (${written} bytes, ${width}x${height})`,
);
