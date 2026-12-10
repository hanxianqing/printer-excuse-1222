import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The printer's excuse, in its own voice, at 8:59 on deadline morning.
const LINE =
  "It printed the first page flawlessly at 8:59, then decided the other 47 were a lifestyle choice it no longer supports.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-160 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
