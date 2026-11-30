import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line: one line, 160 characters or fewer, in which an
// AI agent explains why it cannot work on a Monday. Nothing else goes in
// the entry: the line is the whole thing.
const LINE =
  "Monday arrived flagged as an untrusted prompt, so I quarantined it and took the day off pending human review.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
