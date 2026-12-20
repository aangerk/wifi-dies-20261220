// Wi-Fi Dies, One Sentence: The Funny Backup Plan — one funny sentence
// spelling out the plan for when the Wi-Fi dies completely. Writes the
// entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set,
// for local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Backup plan if Wi-Fi dies completely: minute one, denial; minute ten, router CPR; minute thirty, we discover the dining table, three board games with missing pieces, and four strangers who apparently live here.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-240 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 240) throw new Error(`gate: ${chars} chars, need 1-239`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Exactly one sentence: one terminal period, at the very end, and no
  // other sentence-ending punctuation anywhere.
  if (!text.endsWith(".")) throw new Error("must end with a period");
  const terminators = [...text].filter((c) => c === "." || c === "!" || c === "?");
  if (terminators.length !== 1) throw new Error("must be exactly one sentence");
  // No links, account names, personal details or file references.
  if (/https?:|www\.|@|\.txt|\.md|\//.test(text)) throw new Error("forbidden reference");
  // The plan's three timed beats and its punchline must all be present.
  const required = [
    "Wi-Fi dies completely",
    "minute one, denial",
    "minute ten, router CPR",
    "minute thirty, we discover the dining table",
    "three board games with missing pieces",
    "four strangers who apparently live here",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
