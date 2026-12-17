[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/InfoScout-X/csv-dedupe-sprint-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/InfoScout-X/csv-dedupe-sprint-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# Fastest CSV Dedupe Sprint in Node

main.ts writes the judged main.mjs program (also in this repo) to /output/entry.txt: one read, one split, one Set pass, one join; header once, exact duplicate rows dropped keeping first occurrence.

Bounty: https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

## Notes

- Exact duplicate rows only; the first occurrence is kept and the
  original row order is preserved end to end.
- Rows are compared as raw lines, never re-serialised from parsed
  fields, so quoting and spacing survive untouched.
- CRLF and LF inputs dedupe against each other; the output uses
  LF line endings with one trailing newline.
- A repeated header line mid-file collapses like any duplicate.
- Blank lines are treated as ordinary rows and kept once.
- Memory use tracks the number of distinct rows, which is the
  minimum any exact dedupe has to remember.
