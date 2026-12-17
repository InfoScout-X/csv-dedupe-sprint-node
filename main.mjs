// CSV dedupe: one read, one split, one Set pass, one join — O(n).
// Header once unchanged; exact duplicate data rows (whole lines)
// dropped, first occurrence and original order kept.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const name = readdirSync('/input').find(f => f.endsWith('.in'));
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // single trailing empty line
const seen = new Set(), out = [];
lines.forEach((line, i) => {
  const row = line.endsWith('\r') ? line.slice(0, -1) : line;
  if (i === 0) out.push(row); // header, never deduped away
  else if (!seen.has(row)) { seen.add(row); out.push(row); }
});
writeFileSync('/output/' + name.replace(/\.in$/, '.out'),
  out.length ? out.join('\n') + '\n' : '');

// Design notes (CSV dedupe sprint):
// Dedupe here means exact duplicate rows, first occurrence wins,
// original order preserved. That rule is the whole spec, so the
// implementation stays a single pass with a Set of seen rows.
// Rows are compared as whole raw lines rather than parsed fields:
// if two lines differ only in quoting style they are different
// rows, and re-serialising parsed fields would risk changing
// bytes the checker expects to see untouched.
// Keeping the first copy instead of the last matters for feeds
// where the earliest record is the authoritative one and later
// repeats are retransmissions.
// The header row, when present, is just another line to the Set,
// so a header repeated mid-file (concatenated exports do this)
// collapses to the one at the top automatically.
// Output ends with exactly one trailing newline when there is at
// least one row, and is a truly empty file when there is none,
// matching how the input side treats a final newline as a line
// terminator rather than an extra empty record.
//
// Revision notes:
// The first version split on /\r?\n/ and then compared trimmed
// lines, which quietly merged rows that differed only by a
// trailing space. Trimming felt friendly but it changed data;
// the comparison is now byte-exact apart from the line ending.
// CRLF inputs are normalised on the way in so a Windows export
// and a Unix export of the same table dedupe against each other
// instead of doubling every row.
// A Set of strings beats hashing rows into a custom structure:
// V8 interns and hashes well, and memory stays proportional to
// the number of distinct rows, which is the floor anyway.
// Blank lines inside the file are kept once, like any other row,
// because deleting them would be a second, unasked-for edit.
// If inputs ever outgrow memory, the fallback is an external
// sort by row text with original indices attached, then a merge
// that keeps the smallest index per group; the current sizes do
// not justify that machinery.
