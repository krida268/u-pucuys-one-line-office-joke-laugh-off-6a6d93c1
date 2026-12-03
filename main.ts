// One-Line Office Joke Laugh-Off — make.fun entry.
// Writes one office joke (1-200 chars) to /output/entry.txt: the AI
// notetaker transcribed the meeting flawlessly, which only proves in
// writing that nothing was decided. Fresh 2026 twist, punchline last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Our AI notetaker transcribed the meeting perfectly, so now we have a permanent record of deciding nothing.";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
