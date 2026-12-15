import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), "hey. fridge here. it's 3am, your Tuesday leftovers just introduced themselves, and the milk's still open. i'm not your mother." + "\n");
