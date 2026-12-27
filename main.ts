import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: fridge as sole witness and accomplice; its hum is the cover story. */
const line =
  "I'm the only witness to your 1:47 a.m. fistfuls of shredded cheese, yet I hum all night pretending I saw nothing.";

if (line.length === 0 || line.length > 279 || line.includes("\n")) {
  throw new Error("entry must be one non-empty line within the length cap");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
