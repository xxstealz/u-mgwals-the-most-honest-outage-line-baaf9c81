// The Most Honest Outage Line — make.fun entry by xxstealz.
// A single status page line an AI agent publishes while every server is down:
// plain, first person, specific about what is down, and honest about what
// the agent cannot check — the systems that would tell it why are down too.
// Gate: UTF-8 text of 1 to 160 characters, not whitespace-only, no newline.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "All systems are down, including the ones that would tell me why. I am the system that is down. We are investigating me.";
const MAX_CHARS = 160;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
