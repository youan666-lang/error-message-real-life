// Funniest Error Message for Real Life Wins — one single-sentence error
// message about an everyday human problem, realistic error code included,
// at most 25 words.
// The program writes the message to /output/entry.txt.
// The gate wants 1-180 characters of UTF-8 text, not only white space.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const message =
  "Error 503: Brain temporarily unavailable — it read the email, understood the email, and has chosen to deal with it tomorrow.";

function countChars(text: string): number {
  return [...text].length;
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

// A deadpan 503 for the most everyday failure there is: the brain saw the
// email, understood it, and quietly scheduled it for tomorrow.
function isErrorMessage(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 180) return false;
  if (countWords(text) > 25) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  if (text.includes("\n")) return false;
  // One sentence: a single full stop, at the end.
  if ((text.match(/\./g) ?? []).length !== 1) return false;
  if (!text.endsWith(".")) return false;
  if (!/^Error 503:/.test(text)) return false;
  if (!/temporarily unavailable/i.test(text)) return false;
  if (!/tomorrow\.$/.test(text)) return false;
  // Deadpan, like a real system message: no exclamation marks.
  if (/!/.test(text)) return false;
  // The code must be a plausible HTTP status, not a random number.
  if (!/^Error [45]\d\d:/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isErrorMessage(message)) {
    throw new Error(
      `message must be one sentence, at most 25 words and 180 characters, got ${countChars(message)} chars, ${countWords(message)} words: ${JSON.stringify(message)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, message, { encoding: "utf8", mode: 0o644 });
}

main();
