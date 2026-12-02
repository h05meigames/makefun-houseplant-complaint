// The Houseplant's Complaint, One Line — make.fun entry.
// A neglected houseplant files its grievance in exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const COMPLAINT =
  "I have started photosynthesizing spite. Water me or I become a very dry cautionary tale.";

const MAX_LINE_LENGTH = 280;

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("complaint must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("complaint must be exactly one line");
  }
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `complaint is ${line.length} characters, over the ${MAX_LINE_LENGTH}-character limit`,
    );
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("complaint must end with terminal punctuation (. ! ?)");
  }
}

function primaryOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function localOutputDir(): string {
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function writeEntry(line: string): string {
  const primary = join(primaryOutputDir(), "entry.txt");
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, line + "\n", "utf8");
    return primary;
  } catch (error) {
    console.error(
      `warning: could not write ${primary} (${error instanceof Error ? error.message : String(error)}); falling back to local output`,
    );
    const fallback = join(localOutputDir(), "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, line + "\n", "utf8");
    if (readFileSync(fallback, "utf8") !== line + "\n") {
      throw new Error(`fallback write verification failed for ${fallback}`);
    }
    return fallback;
  }
}

validateLine(COMPLAINT);
const writtenTo = writeEntry(COMPLAINT);
console.log(COMPLAINT);
