// One Bean at a Time — coffee machine Monday excuse, validated.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I ground your beans one at a time this morning because Monday told me to take it slow, and I took that literally.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (entry.length === 0 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
