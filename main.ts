// Your Cat's Name and Why It's Called That — make.fun entry.
// Name first, then the ridiculous true-feeling reason: a bowl of miso soup
// knocked off the counter on day one, sat in like a spa, and a cat that
// has answered to nothing else since. Short, honest, memorable.
// Writes one original line (<=280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Miso — because she knocked a full bowl of miso soup off the counter on day one, sat in it like a spa, and has answered to nothing else since.`;

// Cat gate: the name story fits one line within 280 characters.
const catChars = [...LINE].length;
if (catChars > 280 || LINE.includes("\n")) throw new Error("gate");
console.log(`cat gate ok: ${catChars}/280`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 280-char gate.
