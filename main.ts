// Your Job in 2027: The Sharpest Line — one line, 1-140 chars, about what
// AI does to a specific job by 2027. Prediction with a roast's edge: the
// therapist is not replaced, she is reduced to the one thing the machine
// cannot bill for — nodding at its summary, at $200 an hour.
import * as fs from "node:fs";

const LINE =
  "By 2027 the AI does the therapy, and the therapist's job is nodding at its summary for $200 an hour.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, gate is 1-140`);
  }
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (line.includes("\n")) throw new Error("entry must be a single line");
  // One sentence, one beat: the punch ("$200 an hour") must land last.
  if (!line.endsWith(".")) throw new Error("entry must end on its punch");
  if (/\s{2,}/.test(line)) throw new Error("entry has padded spacing");
}

validate(LINE);
const words = LINE.split(" ").length;
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars, ${words} words)`);
