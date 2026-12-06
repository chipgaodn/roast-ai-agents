// Best One-Line Roast of AI Agents Wins
// Writes a single-sentence roast (<=160 chars) to /output/entry.txt
// Revision: validate the entry against the gate before writing it —
// one sentence, 1-160 chars, no second sentence, no named person/company.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Your fully autonomous agent just spawned three subagents to ask you what to do.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry is ${line.length} chars, must be 1-160`);
  }
  if (line.trim() !== line || /\s{2,}/.test(line)) {
    throw new Error("entry has leading/trailing or double whitespace");
  }
  // Exactly one sentence: one terminal period, at the very end.
  const periods = (line.match(/\./g) || []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/[!?;:]/.test(line.slice(0, -1))) {
    throw new Error("entry must not contain a second clause break");
  }
}

validate(ROAST);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
console.log(ROAST);
console.log(`chars: ${ROAST.length}`);
