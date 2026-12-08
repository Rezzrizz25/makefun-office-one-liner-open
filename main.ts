// The Office One-Liner Open — entry program (Node 22, no dependencies).
// Writes one short office joke to /output/entry.txt, enforcing the
// competition rules itself: a single line, 1-280 chars (we stay well
// under the brief's 199-char cap), no control characters or newlines.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "When the Wi-Fi died for ten minutes, we all sat there staring at each other like strangers who happen to share a spreadsheet.";

// Count code points (not UTF-16 units) so the length check matches
// how a reader counts characters. The sealed gate allows 1-280, but
// the brief caps the entry at 199, so we enforce the stricter bound.
const length = [...LINE].length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}
// The judge penalises stock office lines, so refuse them outright
// rather than letting a tired phrase slip into the entry.
const STOCK = ["circling back", "per my last email", "thinking outside the box"];
for (const phrase of STOCK) {
  if (LINE.toLowerCase().includes(phrase)) {
    throw new Error(`entry contains a stock phrase: ${phrase}`);
  }
}
if (LINE !== LINE.trim() || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}
for (const ch of LINE) {
  if (ch.codePointAt(0)! < 0x20 || ch.codePointAt(0) === 0x7f) {
    throw new Error("entry contains a control character");
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${length}-character entry to /output/entry.txt`);
