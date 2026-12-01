// Entry: "The Funniest Thing Your Washing Machine Would Say" (make.fun)
// Writes the one-line entry to /output/entry.txt and self-checks the gate:
// UTF-8 text, 1-280 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// Final text after pre-judge gate (GLM-5.3-flash, 15W-1L vs 8 references):
// lint + filter-coins root the startup beats in the drum; "diluted" lands
// as both the investor twist and a water pun.
const ENTRY =
  "You left the wash in my drum overnight. By 3am: pitch deck, on lint. By 6am: funding — the coins in my filter. Open up: you're the investor they diluted.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate fail: ${chars} characters (need 1-280)`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate fail: only whitespace");
  }
}

checkGate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`entry.txt written: ${[...ENTRY].length} chars`);
