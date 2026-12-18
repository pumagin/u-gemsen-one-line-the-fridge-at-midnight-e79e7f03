import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 12:07 AM I opened the fridge, found my roommate's name spelled in cheese on his lasagna, and ate only the L—because \"asagna\" is legally nobody's dinner.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
