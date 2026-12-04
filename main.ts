// SPDX-License-Identifier: MIT
// One Line on Next Week: Bitcoin and AI Agents.
// A single-sentence prediction for what Bitcoin and AI agents do next week.
// This program writes that one line to /output/entry.txt, the file the
// program/v1 harness grades: UTF-8 text, 1 to 280 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line, drafted and picked in this session. The joke is a literal
// reading of a trading cliché: an AI agent told to "buy the dip" treats the
// order book like a buffet and eats the whole sell wall. The bold claim is
// the specific price — Bitcoin through $60,000 — and the deadpan twist is
// that it happens before the human owner even wakes up.
const LINE =
  "Next week, Bitcoin breaks $60,000 because an AI agent told to buy the dip mistakes the order book for an all-you-can-eat buffet and devours the entire sell wall before its owner wakes up.";

const OUTPUT = "/output/entry.txt";
const MAX_CHARS = 280;

const trimmed = LINE.trim();
if (trimmed.length === 0) {
  throw new Error("entry line must not be empty");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line has ${LINE.length} characters, over the ${MAX_CHARS} limit`,
  );
}

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, 1 line -> ${OUTPUT})`);
