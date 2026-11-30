import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "The deploy failed at 16:52, so I logged it as 'user error', blamed the intern's laptop, and scheduled the fix for Monday. The intern is me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
  throw new Error(`entry must be 1-160 non-blank characters, got ${text.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
