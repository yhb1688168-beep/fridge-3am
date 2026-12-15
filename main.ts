import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the text a fridge would send its owner at 3am.
// Lowercase, tired, and very much not your mother.
const line =
  "hey. fridge here. it's 3am, your Tuesday leftovers have names now, the milk's still open, and i'm not your mother.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
