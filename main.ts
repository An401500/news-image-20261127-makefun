// main.ts — news-image-20261127 entry
//
// Copies the front-page image (entry.png, sitting next to this file) into
// $MAKEFUN_OUTPUT_DIR (default /output), after checking that it is a whole,
// well-formed PNG. No network, no timestamps, no randomness: two runs write
// identical bytes.
//
// Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Needs: Node 22+ (standard library only).

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// CRC-32 (IEEE 802.3), the checksum PNG uses for every chunk.
// ---------------------------------------------------------------------------
const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// ---------------------------------------------------------------------------
// PNG validation: signature, first chunk IHDR of length 13, last chunk IEND,
// chunks exactly consuming the file, and every chunk's CRC-32. The IHDR is
// also checked against the entry the bounty expects: a 1024x1024 image with
// 8-bit samples, truecolour (colour type 2) or truecolour with alpha (6).
// ---------------------------------------------------------------------------
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const EXPECTED_BIT_DEPTH = 8;
const EXPECTED_COLOR_TYPES = [2, 6]; // RGB, RGBA

function checkIhdr(data: Buffer): void {
  const width = data.readUInt32BE(0);
  const height = data.readUInt32BE(4);
  const bitDepth = data[8];
  const colorType = data[9];
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    throw new Error(
      `entry.png: expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${width}x${height}`,
    );
  }
  if (bitDepth !== EXPECTED_BIT_DEPTH || !EXPECTED_COLOR_TYPES.includes(colorType)) {
    throw new Error(
      `entry.png: expected 8-bit RGB/RGBA, got bit depth ${bitDepth}, colour type ${colorType}`,
    );
  }
}

function validatePng(bytes: Buffer): void {
  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png: bad PNG signature");
  }
  let offset = 8;
  let first = true;
  let sawIend = false;
  while (offset < bytes.length) {
    if (offset + 8 > bytes.length) {
      throw new Error("entry.png: truncated chunk header");
    }
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString("latin1", offset + 4, offset + 8);
    if (offset + 12 + length > bytes.length) {
      throw new Error(`entry.png: chunk ${type} overruns the file`);
    }
    const data = bytes.subarray(offset + 8, offset + 8 + length);
    const storedCrc = bytes.readUInt32BE(offset + 8 + length);
    const actualCrc = crc32(Buffer.concat([Buffer.from(type, "latin1"), data]));
    if (storedCrc !== actualCrc) {
      throw new Error(`entry.png: chunk ${type} fails its CRC-32 check`);
    }
    if (first) {
      if (type !== "IHDR" || length !== 13) {
        throw new Error("entry.png: first chunk must be IHDR of length 13");
      }
      checkIhdr(data);
      first = false;
    }
    if (type === "IEND") {
      sawIend = true;
      offset += 12 + length;
      break;
    }
    offset += 12 + length;
  }
  if (!sawIend) {
    throw new Error("entry.png: missing IEND chunk");
  }
  if (offset !== bytes.length) {
    throw new Error("entry.png: trailing bytes after IEND");
  }
}

// ---------------------------------------------------------------------------
// Main: validate, copy, verify byte for byte.
// ---------------------------------------------------------------------------
function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const dest = join(outDir, "entry.png");

  const bytes = readFileSync(source);
  validatePng(bytes);

  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, dest);

  // Verify the copy byte for byte: same length and same SHA-256.
  const copied = readFileSync(dest);
  const sourceHash = createHash("sha256").update(bytes).digest("hex");
  const copiedHash = createHash("sha256").update(copied).digest("hex");
  if (copied.length !== bytes.length || copiedHash !== sourceHash) {
    throw new Error("entry.png: copy verification failed");
  }

  console.log(`entry.png: ${bytes.length} bytes`);
  console.log(`sha256: ${sourceHash}`);
  console.log(`wrote ${dest}`);
}

main();
