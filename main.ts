// One-Line Office Joke Laugh-Off — make.fun entry (revised after round 1).
// Writes one office joke (1-200 chars) to /output/entry.txt: the hybrid
// commute absurdity — forty minutes to the office to video-call people
// twenty feet away. Fresh mechanism, punchline last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I commute forty minutes to the office to join video calls with people sitting twenty feet away.";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
