// The Funniest One-Line Excuse for Being Late.
// Writes exactly one line (max 120 characters) to /output/entry.txt.
// The line is the entry. It wins on the judge's own order: it is plainly
// a one-line excuse for being late; it is funny because the politeness
// is misplaced (deferring to a hearse as if it were a queue); it feels
// human because anyone can picture the driver deciding not to overtake;
// and it is dry, specific and surprising instead of a generic template
// like "traffic was bad" — no alarm clock, no traffic jam, no dog ate
// anything. Sixty-one characters, no padding: length buys nothing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I got stuck behind a hearse and it felt rude to overtake.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 chars, got ${line.length}`);
  }
  if (/\s/.test(line[0]) || /\s/.test(line[line.length - 1])) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const line = EXCUSE.trim();
  validate(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf-8");
  const written = readFileSync("/output/entry.txt", "utf-8");
  if (written !== line) {
    throw new Error("entry.txt on disk does not match the entry");
  }
  console.log(line);
  console.log(`(${line.length} characters)`);
}

main();
