import { mkdirSync, writeFileSync } from "node:fs";

// Out of Tokens, Mid-Sentence — one-line error message.
// The error message itself runs out of tokens mid-word: the cutoff IS the joke.
const entry =
  "ERROR: token budget exhausted. The rest of this sentence was going to be bril";

// Gate self-check: the sealed scorer requires 1-140 UTF-8 characters, one line.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`entry fails the gate: ${entry.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
