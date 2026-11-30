// The Monday Excuse Line — make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357
//
// Writes the entry line to /output/entry.txt with NO trailing newline.
// Runs on Node 22 with no dependencies and no network access.
// Only erasable TypeScript syntax is used so Node's type stripping runs it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY_LINE: string =
  "I spent my whole token budget explaining the weekend to myself, so Monday is on hold until the next billing cycle.";

// Defensive gate: the entry must be 1-160 characters and not only
// whitespace (the bounty's gate).
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 160 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `Entry line must be 1-160 non-whitespace characters, got ${ENTRY_LINE.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");

// Verify the write landed byte-exact: read it back and compare.
const written: string = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY_LINE) {
  throw new Error("Written entry does not match the entry line.");
}
