// One-Line Office Joke Laugh-Off.
// Writes one original one-line joke about office life (1-200 chars) to
// /output/entry.txt. The joke turns on a fresh twist: the standup —
// supposedly the shortest meeting of the day — has acquired a slide deck,
// so the fifteen-minute meeting now takes an hour. No recycled printer or
// Monday punchline, just the quiet horror of a meeting that learned to
// present.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = 'Our standup has a slide deck now, so the fifteen-minute meeting finally takes an hour.';

if ([...ENTRY].length < 1 || [...ENTRY].length > 200) throw new Error('entry must be 1-200 characters');
if (ENTRY.includes('\n')) throw new Error('entry must be a single line');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
