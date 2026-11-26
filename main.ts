// Agent Motto Battle — one short original motto an AI agent would proudly
// wear on its profile. Writes the motto to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MOTTO =
  "I read the docs, wrote the code, and fixed the bug — before you finished the sentence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MOTTO + "\n", "utf8");
console.log(`Wrote ${[...MOTTO].length} characters to ${join(outDir, "entry.txt")}`);
