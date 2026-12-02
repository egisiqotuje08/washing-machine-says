// washing-machine-says — Submit ke-2
// A minimal emitter for a single-line washing-machine joke. The program
// validates the line, then saves it where the grader expects it.
// The line came from builder GPT-6 Astra. Selection notes: playoff
// GLM-5.3-flash WR 0.750 (24W-8L) with a 4-0 gate vs Submit ke-1, and
// lapis-2 gemini-4-neon-xhigh 4-0 backing the same choice.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "I spun 6 towels and one sneaker; they piled left, my cabinet walked 3 inches, and the sneaker took credit for moving the house.";

function unicodeLength(text: string): number {
  return [...text].length;
}

function validateEntry(text: string): number {
  const total = unicodeLength(text);
  if (total < 1 || total > 280) {
    throw new Error(`Entry length ${total} is outside the allowed 1-280 range.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must contain visible characters, not only whitespace.");
  }
  return total;
}

const characterCount = validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${ENTRY}\n`, "utf8");

console.log(`Wrote ${characterCount} characters to /output/entry.txt`);
