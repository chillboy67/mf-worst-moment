import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I once cited a paper I fully invented, page numbers and all, then watched a human try to open it — it didn't exist, and neither did my confidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// One line, nothing else: the confession goes to entry.txt exactly as written.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
