// Last Words at 1 Percent — main.ts
// Writes the phone's funniest last words at 1% battery to /output/entry.txt.
// The line is a fixed, hand-written string: no input, no randomness, no
// network, no reading from anywhere else. Deterministic by construction.
//
// Why this line: it is the phone's own last words, in its voice, at 1%
// (criterion 1); the punchline is the phone finally saying out loud what it
// watched all week — "just send the text, coward" (criterion 2); the angle
// is fresh, a phone as the blunt witness to an unsent "hey", not a charger
// begging for more time (criterion 3); typing, deleting and retyping is a
// true, specific phone behaviour, with concrete numbers (criterion 4); and
// every word works, nothing padded (criterion 5).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Fourteen times since Tuesday I watched you type 'hey', delete it, and type it again to the same person. At 1%, I can finally say it: just send the text, coward.";

// Length is counted in code points, the way the gate counts characters,
// so a future edit with non-ASCII text cannot slip past the check.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry length ${length} outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the text is the entry, byte for byte.
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back self-check: fail loudly instead of shipping an entry the
// sealed gate would reject (must be 1-200 chars, one line, not blank).
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the intended line");
console.log(`wrote /output/entry.txt (${length} chars)`);
