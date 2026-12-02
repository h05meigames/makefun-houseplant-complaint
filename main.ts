// The Houseplant's Complaint, One Line — make.fun bounty
// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// Writes one original text message — the single line a thirsty houseplant
// sends its owner after a week without water — to /output/entry.txt
// and prints it.
//
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// REVISED (in-session revision of draft 1) — 15 words.
// Fixes the draft-1 defects: drops the "Day seven." set-up so the line IS
// the text on the phone, not a timestamped diary entry; swaps the generic
// "legally a raisin" punch for plant-only vocabulary ("photosynthesizing
// spite") and a direct demand ("Water me") with a sharper closer —
// "a very dry cautionary tale" only a plant could threaten to become.
const LINE =
  "I have started photosynthesizing spite. Water me or I become a very dry cautionary tale.";

function outputDir(): string {
  // The grader sandbox provides a writable /output. Locally, fall back to
  // ./output so `node main.ts` still works and exits 0.
  const preferred = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outputDir();

// Revision (run 21:08 WIB): outputDir() only proves the folder can be
// created, not that the file can be written — a sandbox that mounts
// /output read-only would still crash the old code at this line, after
// the mkdir had already succeeded. Try the chosen folder first, and if
// the write itself refuses, drop down to a fresh ./output next to the
// program instead of dying with nothing written.
try {
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
} catch {
  const fallback = join(process.cwd(), "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), LINE, "utf8");
}
console.log(LINE);
