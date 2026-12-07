// One Line, One Excuse — entry program (Node 22, stdlib only).
//
// The excuse in one breath: we are delaying the game again so the NPCs
// can finish their union negotiations — they want weekends off, and
// honestly, so do we. Chosen over two other candidates because it sounds
// like a real studio statement quietly falling apart (the "honestly, so do
// we" lets the corporate voice crack at the very end), it is fresh (no
// polish, no bugs, no difficult year), and the absurd step — NPCs
// unionising — is specific to games. Rejected: "We have delayed the game
// again because the final boss keeps filing HR complaints against the
// developers, and frankly, he has a point." (the HR joke is good but the
// punch lands mid-sentence and then explains itself) and "The game is
// delayed because our lead designer accidentally shipped the fun to the
// wrong warehouse and it is now somewhere in Ohio." (a fun image, but
// "shipped the fun" is a pun bolted on, and the line is about logistics
// rather than an excuse a studio would actually give).
// Verified locally: the line is 128 characters, exactly one line, no
// leading or trailing space — inside the 1-200 gate.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'We are delaying the game again so the NPCs can finish their union negotiations — they want weekends off, and honestly, so do we.';

// The sealed scorer takes 1-200 characters of non-whitespace on exactly
// one line. Check the excuse before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 200) {
    throw new Error(`excuse is ${line.length} chars, over the 200-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('excuse must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('excuse must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('excuse must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('excuse must not contain a double space');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different excuse.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
