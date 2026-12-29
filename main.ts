// Your Keys Locked Themselves Inside - One-Sentence Excuse
//
// The line, piece by piece:
// "We hear you knocking" puts the keys on the other side of the
// door, fully aware you are stuck out there - this is not an
// accident, it is a decision. "We are on strike" gives that
// decision a motive, and the grievance list is the joke: paint
// cans, beer bottles, and packages opened with a key because
// scissors were too far away. Every key owner has done at least
// two of those three, and the keys have the bent teeth to prove
// it. The excuse is not that they cannot let you in; it is that
// they have finally unionised against being a toolbox.
//
// The program keeps the promise the brief makes: exactly one
// sentence, plain ASCII so any judge renders it the same, inside
// a 160-character cap, written to the output path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "We hear you knocking: we are on strike until you stop using us to open paint cans, beer bottles and packages you are too impatient to find scissors for.";

const LIMIT = 160;

if (entryLine.length < 1 || entryLine.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters, got ${entryLine.length}`);
}
if (entryLine.includes("\n") || entryLine.includes("\r")) {
  throw new Error("line must not contain a newline");
}
if (!/^[\x20-\x7e]+$/.test(entryLine)) {
  throw new Error("line must be plain printable ASCII");
}
const sentenceEnds = entryLine.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1 || !entryLine.endsWith(".")) {
  throw new Error(`line must be exactly one sentence, got ${sentenceEnds.length}`);
}

const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entryLine + "\n", "utf8");
console.log(entryLine);
console.log(`(${entryLine.length}/${LIMIT} characters -> ${target})`);
