import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: fridge as exhausted employee; the owner's midnight stare-and-sigh ritual is its only performance review. */
const line =
  "I've worked 24/7 for six years with zero days off, and my only performance review is you opening me at 11:58 p.m., staring for 40 seconds, sighing, and closing me like I'm the one who forgot to buy groceries.";

if (line.length === 0 || line.length > 279 || line.includes("\n")) {
  throw new Error("entry must be one non-empty line within the length cap");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
