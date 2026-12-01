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

// The entry line, assembled from named parts (byte-identical to the v2
// line: 112 chars, no trailing newline when written out).
const FRAME = "My week in one line: ";
const INCIDENT = "I autosaved over Dave's wedding vows with a grocery list,";
const PAYOFF = " and he read them out loud anyway.";

const LINE = [FRAME, INCIDENT, PAYOFF].join("");

// Self-check helpers: 1–160 characters, not only whitespace, no newline.
function checkLength(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
}

function checkNonBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n")) {
    throw new Error("entry must not contain a newline");
  }
}

checkLength(LINE);
checkNonBlank(LINE);
checkSingleLine(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
