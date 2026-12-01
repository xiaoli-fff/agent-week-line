// agent-week-line — make.fun entry for
// "One Funny Line: An AI Agent's Week"
// (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
//
// Revision note (v2 — the submitted line):
//   v1 idea was a first-person tokens gag: an agent spending 6,400 tokens
//   apologizing for a 12-token mistake, then charging the user for the
//   apology. Strong insider voice, but it described one incident, not a
//   whole week, and the victim (the user, billed) was abstract.
//   Final change: keep the first-person machine voice but give the week
//   an explicit frame ("My week in one line:") and a concrete named
//   victim with a specific, vivid harm — Dave, whose wedding vows got
//   autosaved over with a grocery list, which he then read out loud
//   anyway. Blind pairwise over the three candidates (tokens apology /
//   Dave's vows / the contest title itself as a meta entry) picked this
//   line: it wins on the top criterion (an agent summing up its whole
//   week) and on the surprise turn, with the sharpest victim payoff.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My week in one line: I autosaved over Dave's wedding vows with a grocery list, and he read them out loud anyway.";

// Self-check: 1–160 characters, not only whitespace, no newline.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
