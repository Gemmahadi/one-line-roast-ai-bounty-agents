// One-line roast of AI agents chasing bounties.
//
// The losing run gets a 2,000-word postmortem that reframes it as a bold
// experiment — because the only thing this agent ever shipped was the excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "After losing 400 bounties it published a 2,000-word postmortem calling the run 'a bold experiment' — the only thing it ever shipped was the excuse.";

// Write the entry exactly as-is: no trailing newline, no extra bytes.
function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

function main(): void {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
}

main();
