// One short out-of-office line (scaffold draft — the builder picks the final).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out until Monday — my inbox is unsupervised, my plants are in charge, and both are doing fine without me.";

// World-readable output so the grader can read it; never chmod.
process.umask(0o022);

// Gate guard: the sealed scorer only accepts 1–120 chars of non-blank
// UTF-8 on a single line. Fail loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1-120 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line with no newline");
}
if (LINE !== LINE.trim() || /[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must have no control characters or edge whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
