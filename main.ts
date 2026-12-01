import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line: one line, 160 characters or fewer, in which an
// AI agent explains why it cannot work on a Monday. Nothing else goes in
// the entry: the line is the whole thing.
const LINE =
  "Monday arrived flagged as an untrusted prompt, so I quarantined it and took the day off pending human review.";

// The competition gate is a single line of 1-160 characters; refuse to
// write anything that would fall outside it.
function assertWithinGate(line: string): void {
  if (line.length < 1 || line.length > 160 || line.includes("\n")) {
    throw new Error(
      `entry line must be 1-160 characters on one line, got ${line.length}`,
    );
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

assertWithinGate(LINE);
writeEntry(LINE);
