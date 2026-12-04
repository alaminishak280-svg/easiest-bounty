import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun's "The Easiest Bounty in the World":
// the program writes exactly one word to /output/entry.txt.
// The word is "defenestration" — a real single English word that
// lands in one breath: funny, strange and forceful, the act of
// throwing something (or someone) out of a window. In a field of
// pretty, obvious words it is the unexpected one, and it needs no
// explanation or context to hit.
//
// The program is fully deterministic: no input, no network, no
// randomness, no environment reads, no model calls. It always
// writes the same fourteen bytes.
const WORD = "defenestration";

// Guard the gate: the entry must be exactly one word, 1-280 chars.
if (!/^[^\s]+$/.test(WORD) || WORD.length > 280) {
  throw new Error("entry word is not exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
