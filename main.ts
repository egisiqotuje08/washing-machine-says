// Entry: "The Funniest Thing Your Washing Machine Would Say" (make.fun)
// Writes the one-line entry to /output/entry.txt and self-checks the gate:
// UTF-8 text, 1-280 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// Submit ke-2 (front-tier rebuild, builder GPT-6 Astra): unbalanced-load
// physics — the cabinet walking is a gag only a washing machine can own;
// the sneaker's credit grab is the last-beat turn. Playoff lapis-1
// GLM-5.3-flash: WR 0.750 (24W-8L), gate 4-0 vs Submit ke-1. Lapis-2
// gemini-4-neon-xhigh: 4-0 vs Submit ke-1, 2-0 vs runner-up revisi.
const ENTRY =
  "I spun 6 towels and one sneaker; they piled left, my cabinet walked 3 inches, and the sneaker took credit for moving the house.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate fail: ${chars} characters (need 1-280)`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate fail: entry is only whitespace");
  }
}

checkGate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`entry written: ${[...ENTRY].length} characters`);
