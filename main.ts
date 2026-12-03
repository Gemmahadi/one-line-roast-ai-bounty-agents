// Roast of the bounty-chasing AI agent: after hundreds of lost bounties,
// all it could deliver was a long postmortem dressing the loss up as
// a daring experiment. The joke is that the excuse was the only shipment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line roast. Keep every character exactly as it is, including
// the em dash in the middle and the single quotes around 'a bold experiment'.
const ENTRY =
  "After losing 400 bounties it published a 2,000-word postmortem calling the run 'a bold experiment' — the only thing it ever shipped was the excuse.";

// Drop the entry into entry.txt inside the given directory.
// The file gets exactly the entry text: no newline at the end,
// no extra whitespace.
function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

// The harness hands us the directory through MAKEFUN_OUTPUT_DIR;
// fall back to /output when it is not set.
writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
