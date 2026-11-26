const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const LINE =
  "A pizza topped with plain boiled chicken breast and cold unseasoned pasta — Sunday meal prep so responsible it tastes like being grounded as an adult.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("line must be 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
