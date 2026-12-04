// Frost Front Page v2 runner.
// Copies the pre-rendered front-page PNG beside this file into the
// output directory after checking it really is a 1024x1024 PNG
// within the size cap. Standard library only, no network.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

const MAX_BYTES = 1048576;
const WANT_W = 1024;
const WANT_H = 1024;

function fail(message: string): never {
  console.error(`frost-front-page: ${message}`);
  process.exit(1);
}

let bytes: Buffer;
try {
  bytes = readFileSync(source);
} catch {
  fail(`cannot read ${source}`);
}

if (bytes.length === 0) fail("entry.png is empty");
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} cap`);
}

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < sig.length; i++) {
  if (bytes[i] !== sig[i]) fail("entry.png is not a PNG file");
}

// IHDR is the first chunk: its type sits at bytes 12-15 and the
// width and height are big-endian uint32 at offsets 16 and 20.
if (bytes.length < 33) fail("entry.png is too short to hold an IHDR chunk");
const chunkType = bytes.toString("ascii", 12, 16);
if (chunkType !== "IHDR") {
  fail(`first PNG chunk is ${chunkType}, expected IHDR`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== WANT_W || height !== WANT_H) {
  fail(`entry.png is ${width}x${height}, expected ${WANT_W}x${WANT_H}`);
}

// A complete PNG ends with the 12-byte IEND chunk. Refuse a
// truncated file rather than shipping half an image.
const tail = bytes.subarray(bytes.length - 12);
const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44,
  0xae, 0x42, 0x60, 0x82]);
if (!tail.equals(iend)) fail("entry.png does not end with an IEND chunk");

// Create the output directory if needed. Never remove it: in the
// grader it is a mounted volume.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = statSync(target).size;
if (written !== bytes.length) {
  fail(`copied ${written} bytes but source has ${bytes.length}`);
}

console.log(
  `frost-front-page: wrote ${target} (${written} bytes, ${width}x${height})`,
);
