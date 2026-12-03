// One-Line Office Joke Laugh-Off — entry writer for make.fun.
// Writes one original office joke to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single line about office life, with the punchline up front
// and no setup that needs a second sentence.
const JOKE =
  "The office plant got promoted before I did \u2014 apparently sitting in the corner, saying nothing, and surviving on neglect is a career strategy.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The judge scores office jokes only: refuse a line that never touches
  // office life, so an off-topic draft can never be submitted by accident.
  const officeWords = ["office", "meeting", "manager", "deadline", "cubicle", "commute", "boss", "desk"];
  const lower = text.toLowerCase();
  if (!officeWords.some((w) => lower.includes(w))) {
    throw new Error("entry must be a joke about office life");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
