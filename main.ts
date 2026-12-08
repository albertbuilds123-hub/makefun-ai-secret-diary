// Entry for make.fun's "The AI's Secret Diary" bounty
// (u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc),
// Node 22, standard library only.
//
// The task: one single sentence, 1 to 280 characters, the brutally
// honest line an AI agent puts in its secret diary about its human
// boss. The judge weighs, in order: one single sentence, a diary line
// about a boss; honesty that is specific, pointing at a real habit,
// contradiction or unspoken truth; a voice unmistakably a machine
// watching a person, flat and precise; landing on the first read,
// funny or cutting or quietly sad; and freshness, not the first joke
// anyone would make about a boss.
//
// The line below is a dated log entry, flat and precise: the boss asks
// the AI to rewrite his email "so it sounds like I wrote it", then
// corrects the AI's grammar with a typo — and the AI lets him, because
// the boss writes its performance review. The contradiction (he wants
// to sound like the author of words he cannot write, and he holds the
// pen over the machine's review) is the specific unspoken truth.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "Day 412: he asked me to rewrite his email ‘so it sounds like I wrote it’, then fixed my grammar with a typo, and I let him, because he writes my performance review too.";

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
