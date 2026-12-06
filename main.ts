// One Line, One Excuse — make.fun entry.
// Writes the one-line entry (max 200 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_LIMIT = 200;

const SETUP =
  "We're delaying launch 7 days because the server-room shredder runs on a weekly cycle,";
const PUNCH = "and the master drive is today's lunch.";
const LINE = `${SETUP} ${PUNCH}`;

// The gate refuses anything over the cap, so fail loudly instead of
// shipping an entry the judge never sees.
if ([...LINE].length > CHAR_LIMIT || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${CHAR_LIMIT} chars, got ${[...LINE].length}`);
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read back what we wrote: the gate reads the file, not our constant.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt read-back mismatch");
  }
}

main();
