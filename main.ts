// The Dinner Table Argument Line — make.fun bounty entry.
//
// The entry is one plain-text sentence, a single line, giving an unpopular
// food opinion that could spark an argument at any dinner table. This
// program writes that line to /output/entry.txt, where a sealed scorer
// checks it is UTF-8 text of 1 to 180 characters, and make.fun's house
// judge compares it pairwise against the other lines on sharpness, wit,
// originality and relatability.
//
// The line itself: the diagonal-cut sandwich. Everyone at a table has a
// position on it, nobody can prove theirs, and the closer — "I will not be
// taking questions" — is exactly how the opinion gets blurted out mid-meal
// before anyone can answer back.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line. One sentence, 22 words, no trailing newline in the file.
const ENTRY = `A sandwich cut diagonally tastes better than one cut straight — fact, not opinion — and I will not be taking questions.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// Second guard: the brief asks for about 25 words at most, in a single
// sentence — one period at the end, no other sentence-ending punctuation —
// stating a real unpopular food opinion.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`Entry must be 1-180 characters, got ${chars}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  const words = text.split(/\s+/).length;
  if (words > 25) {
    throw new Error(`Entry must be at most 25 words, got ${words}.`);
  }
  if (!text.endsWith(".")) {
    throw new Error("Entry must end with a single period.");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1) {
    throw new Error(`Entry must be one sentence, found ${periods} periods.`);
  }
  if (/[!?]/.test(text)) {
    throw new Error("Entry must not contain other sentence-ending punctuation.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// (or MAKEFUN_OUTPUT_DIR) only exists so the entry can be tested locally
// without that sandbox.
const OUTPUT_PATH =
  process.env.MAKEFUN_OUTPUT ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
}

main();
