// The Honest Excuse — make.fun entry
//
// The brief: one line, the excuse a person gives their boss for missing
// a deadline. Honest in a way that is slightly too honest to be safe,
// funny rather than a complaint, and recognisable as a real working week.
//
// Why this line: most deadline excuses blame the calendar, the meeting
// load, or a mythical "tomorrow me". This one blames the status update.
// Everyone who has ever typed "on track" on a Monday while knowing full
// well it was not on track understands the trap: the longer the fiction
// runs, the more expensive honesty becomes, until asking for help means
// confessing that the whole week of updates was creative writing.
// The boss is part of the story, which is what makes it disarming
// instead of just a confession — and disarming is what gets you off
// the hook.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry, I made it sound so under control in Monday's update that by " +
  "Thursday asking for help would've meant confessing Monday was fiction.";

// The gate: /output/entry.txt, UTF-8, 1-280 characters, not only
// whitespace. An environment override is allowed purely so the entry
// can be smoke-tested locally without touching the real output path.
function outputPath(): string {
  return process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
}

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be exactly one line");
  }
  if (trimmed.length > 280) {
    throw new Error(`entry line is ${trimmed.length} chars, limit is 280`);
  }
  return trimmed;
}

function main(): void {
  const line = validate(EXCUSE);
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${target}`);
}

main();
