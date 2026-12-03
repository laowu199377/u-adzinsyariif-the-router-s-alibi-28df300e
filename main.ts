// The Router's Alibi — entry program.
//
// Writes a single funny line, spoken in the voice of a WiFi router
// explaining why it dropped the connection at exactly the wrong
// moment, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is
// deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. The router did not fail by accident: the user promised
// "this will only take a minute", and the router took that as a
// challenge, cutting the call to test the claim. The laugh lands on
// the reversal — the router, not the user, is the one running the
// experiment. Revised from the first draft: "your call" and "you
// said" make it direct and personal, and the extra clause about
// hearing it is cut so the punchline lands sooner.
const LINE =
  "I didn't drop your call — you said 'this will only take a minute,' so I decided to test that theory.";

// The gate allows 1 to 140 characters (counted as characters, not
// bytes); refuse to write anything outside it so a bad line can
// never reach the judge.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
