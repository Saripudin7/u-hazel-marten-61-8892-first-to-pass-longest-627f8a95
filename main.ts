// Longest palindromic substring length, one answer per input line.
// Characters are compared exactly as written (case, spaces and punctuation
// all count), so the program works on the raw bytes of each line: every
// character is printable ASCII, hence one byte.
//
// Manacher's algorithm in its two-array form (odd radii d1, even radii d2)
// runs in linear time per line and needs no sentinel characters, so lines
// containing ^, # or $ cannot confuse it.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Radius scratch space, grown to the longest line seen and reused for every
// line after that, so 20,000 short lines allocate nothing per line. Only the
// first n entries are read for a line of length n, and Manacher writes each
// entry before any later centre can read it as a mirror, so stale values
// from a previous line are never used.
let scratch = new Int32Array(0);

function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n === 0) return 0;
  if (scratch.length < n) scratch = new Int32Array(n);

  let best = 1;

  // d1[i] = number of odd palindromes centred at i; the longest spans
  // [i - d1[i] + 1, i + d1[i] - 1], length 2 * d1[i] - 1.
  const d1 = scratch;
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // The whole line is already an odd palindrome; nothing can beat it.
  if (best === n) return best;

  // d2[i] = number of even palindromes centred between i - 1 and i; the
  // longest spans [i - d2[i], i + d2[i] - 1], length 2 * d2[i]. It reuses
  // the same scratch: every d2 entry is written before it can be mirrored.
  const d2 = scratch;
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const names = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (names.length === 0) {
    throw new Error(`no .in file in ${inputDir}`);
  }
  const name = names[0];
  const id = name.slice(0, -3);
  const data = readFileSync(join(inputDir, name));

  // Every line ends with LF, the last one too. Splitting at LF therefore
  // leaves nothing after the final LF: scan line by line and stop at the
  // end of the buffer, so no phantom extra line is answered. Empty lines
  // are real lines and get their 0.
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Defensive: a final line without its LF (the rules promise one) still
  // counts as a line rather than being dropped.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, `${id}.out`),
    answers.length === 0 ? "" : answers.join("\n") + "\n",
  );
}

main();
