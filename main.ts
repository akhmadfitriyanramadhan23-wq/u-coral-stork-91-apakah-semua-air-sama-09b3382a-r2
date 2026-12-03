// Apakah Semua Air Sama — re-entry #2 (Bahasa Indonesia).
// One-line answer: well water files a court appeal for its status,
// demanding recognition from judges PDAM and Aqua, with a case number
// and concrete evidence (lime content, iron smell, a neighbour's certificate).
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUT_NAME = "entry.txt";

const LINE =
  "Tidak. Air sumur mengajukan banding perkara 140/2026: kapur 12 mg/L, bau besi, sertifikat tetangga — PDAM dan Aqua diminta mengakuinya.";

// Gate check: the entry must be 1-140 characters, one line, not only whitespace.
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(`gate: entry is ${LINE.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("gate: entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUT_NAME), LINE, "utf8");
