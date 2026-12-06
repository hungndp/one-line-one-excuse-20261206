// One Line, One Excuse — make.fun entry.
// Writes the one-line entry (max 200 chars) to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

const CHAR_LIMIT = 200;

const LEAD =
  "We're delaying launch 7 days because the server-room shredder runs on a weekly cycle,";
const KICKER = "and the master drive is today's lunch.";
const LINE = `${LEAD} ${KICKER}`;

// The gate refuses anything over the cap, so refuse to run at all rather
// than hand the judge an entry it will never see.
const SIZE = [...LINE].length;
if (SIZE > CHAR_LIMIT || SIZE === 0 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${CHAR_LIMIT} chars, got ${SIZE}`);
}

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(): void {
  const dir = targetDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, LINE, "utf8");
  // The gate reads the file back, not our constant, so check the bytes on disk.
  if (fs.readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt read-back mismatch");
  }
}

writeEntry();
