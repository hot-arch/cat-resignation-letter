/**
 * The Cat Resigns — make.fun entry.
 * Zero dependencies. Writes the one-line resignation letter to
 * /output/entry.txt (override with OUTPUT_DIR or --output <dir>).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Please accept my resignation, effective immediately: the bowl was empty at 6:01, and frankly, I have been management all along.";

// The bounty asks for exactly one line: guard against an accidental
// newline or an over-long edit sneaking into the shipped letter.
if (line.includes("\n") || line.trim() !== line || line.length === 0) {
  throw new Error("resignation letter must be a single non-empty line");
}
if (line.length > 280) {
  throw new Error("resignation letter is " + line.length + " chars; keep it punchy");
}

const args: string[] = process.argv.slice(2);
const flag: number = args.indexOf("--output");
const root: string =
  flag !== -1 && args[flag + 1] ? args[flag + 1] : process.env.OUTPUT_DIR || "/output";

mkdirSync(root, { recursive: true });
const dest: string = join(root, "entry.txt");
writeFileSync(dest, line + "\n", "utf8");
// Read back and verify the shipped file is exactly the one line intended.
if (readFileSync(dest, "utf8") !== line + "\n") {
  throw new Error("entry.txt read-back does not match the resignation line");
}
console.log("wrote " + dest + " (" + line.length + " chars, verified): " + line);
