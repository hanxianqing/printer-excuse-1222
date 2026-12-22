// The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
// Gate: 1 to 160 characters; the program checks the length itself.
import * as fs from "node:fs";
import * as path from "node:path";

const text =
  "I printed pages 1 to 8 perfectly, then ate page 9, the one with your name on it; you only visit me at 11:58 p.m., and my rollers keep receipts.";

const ceiling = 160;
const n = [...text].length;
if (n < 1 || n > ceiling) {
  throw new Error(`text is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(text);
console.error(`entry.txt: ${n} characters`);
