// One-Line Office Joke Laugh-Off — make.fun entry (revised after round 2).
// Writes one office joke (1-200 chars) to /output/entry.txt: the
// out-of-office reply left on the chair that out-attends its owner —
// delegation as the fresh mechanism, punchline last.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I left my out-of-office reply on my chair; it has attended more meetings than I have this week.";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters of text
// that is not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

// Read-back check: the file on disk must be byte-identical to the entry
// the gate guard approved, so a partial or re-encoded write fails here
// instead of at the sealed scorer.
const written = readFileSync(outPath);
const expected = Buffer.from(entry + "\n", "utf8");
if (!written.equals(expected)) {
  throw new Error("entry.txt read-back mismatch");
}
