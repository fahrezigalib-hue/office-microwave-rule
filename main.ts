// One Polite Rule for the Office Microwave — make.fun one-liner entry.
// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Kindly cover your soup, wipe your splatters, and remove your fish before it achieves sentience and starts attending our meetings.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
