const { mkdirSync, writeFileSync } = await import("node:fs"); const { join } = await import("node:path"); const gag = "My manager's door is always open because the lock broke in 2019 and Facilities calls it a culture initiative.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, "entry.txt"), gag, "utf8");
