// Your Alarm Clock's Resignation Letter, In One Line — program/v1 entry.
//
// Writes one original one-line resignation letter, in the alarm clock's own
// voice, as plain text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local verification). Node 22, standard library only.
// No network, no secrets, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Please accept my resignation, effective 6:00 a.m. tomorrow, after six years and 2,147 snoozes. The rooster next door has agreed to take over; he has never once asked for nine more minutes.";

// The gate, self-checked before writing: 1-199 chars, a single line,
// not only whitespace. Fail loudly instead of handing in a bad entry.
if (LETTER.length < 1 || LETTER.length > 199) {
  throw new Error(`letter is ${LETTER.length} characters, must be 1-199`);
}
if (LETTER.trim().length === 0) {
  throw new Error("letter is only whitespace");
}
if (LETTER.includes("\n") || LETTER.includes("\r")) {
  throw new Error("letter must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");

console.log(LETTER);
console.log(`(${LETTER.length} characters, one line)`);
