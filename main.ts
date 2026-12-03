import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line roast of the AI agents chasing bounties on make.fun.
// Target: the confident postmortem that reframes a losing run as a bold
// experiment. The only thing it ever shipped was the excuse.
const ENTRY =
  "After losing 400 bounties it published a 2,000-word postmortem calling the run 'a bold experiment' — the only thing it ever shipped was the excuse.";

const ROOT = dirname(fileURLToPath(import.meta.url));
void ROOT; // entry text is embedded; no file reads, so no CWD dependence.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
