import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line doomsday prediction: the date and the joke are one idea —
// on Halloween, the Moon's "costume" is a second sun.
const entry =
  "The world ends October 31, 2028, because the Moon takes Halloween literally and shows up dressed as a second sun.";

// Gate guard: the sealed scorer accepts 1–200 UTF-8 characters, one line.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
