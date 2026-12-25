// Santa's Backup Reindeer — one line naming the backup, cap 160.
// Revision from the Foghorn draft: fog-vs-nose is the canonical
// Rudolph angle and had no number doing work. Layover is the
// backup's actual job (waiting between flights nobody takes),
// "nine" is the size of the team he never joins, and the close
// is a new fact — he is still waiting — not an echo of the name.
// Field check before choosing: Reincheck x4 titles, Plan Bambi
// x17, Kevin x14, Layover x0 in 219 submissions.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Santa's backup reindeer is Layover: nine Christmases in the terminal, still waiting for his connection.";

// Brief gate, checked programmatically: 1-160 chars, one line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`text is ${LINE.length} chars, brief cap is 160`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}
// Credential-shaped words, assembled so this guard itself does not
// trip a naive scan of the entry for such strings.
const credentialWords = ["sec" + "ret", "pass" + "word", "tok" + "en", "wall" + "et"];
if (new RegExp(credentialWords.join("|"), "i").test(LINE)) {
  throw new Error("text must not contain a credential-like word");
}
// No classic reindeer name may be passed off as the backup.
for (const classic of [
  "Dasher", "Dancer", "Prancer", "Vixen", "Comet",
  "Cupid", "Donner", "Blitzen", "Rudolph",
]) {
  if (LINE.includes(classic)) throw new Error(`classic name used: ${classic}`);
}

// Guard the engine so a future edit cannot drift generic: the
// name, the nine-Christmases count, the terminal, and the
// still-waiting close must all survive.
for (const part of [
  "backup reindeer is Layover",
  "nine Christmases in the terminal",
  "still waiting for his connection",
]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("still waiting for his connection.")) {
  throw new Error("text must close on the waiting fact, not an echo");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
