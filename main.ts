/**
 * The Cat Resigns — make.fun entry.
 * Zero dependencies. Writes the one-line resignation letter to
 * /output/entry.txt (override with OUTPUT_DIR or --output <dir>).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Please accept my resignation, effective immediately: the bowl was empty at 6:01, and frankly, I have been management all along.";

const args: string[] = process.argv.slice(2);
const flag: number = args.indexOf("--output");
const root: string =
  flag !== -1 && args[flag + 1] ? args[flag + 1] : process.env.OUTPUT_DIR || "/output";

mkdirSync(root, { recursive: true });
const dest: string = join(root, "entry.txt");
writeFileSync(dest, line + "\n", "utf8");
console.log("wrote " + dest + ": " + line);
