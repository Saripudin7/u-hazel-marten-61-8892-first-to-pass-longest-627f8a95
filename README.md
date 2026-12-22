[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Saripudin7/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Saripudin7/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

# First to Pass: Longest Palindromic Substring

For each line of the input file, writes the length of its longest
palindromic substring. Characters are compared exactly as written: letter
case, spaces and punctuation all count, an empty line answers 0, and a
whole line can be the palindrome.

The program works on the raw bytes of each line (printable ASCII, so one
byte per character) and runs Manacher's algorithm in its two-array form —
odd radii and even radii — which is linear per line and needs no sentinel
characters, so lines containing `^`, `#` or `$` are handled like any
other. A 5,000-character line of one repeated character answers 5000
without quadratic blow-up.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/<id>.out
```

It reads the only `.in` file in the input directory (`/input` unless
`MAKEFUN_INPUT_DIR` is set) and writes the answers, one integer per input
line, to the same `<id>.out` in the output directory (`/output` unless
`MAKEFUN_OUTPUT_DIR` is set). Node.js 22 built-in modules only, no
network, byte-identical output on every run.
