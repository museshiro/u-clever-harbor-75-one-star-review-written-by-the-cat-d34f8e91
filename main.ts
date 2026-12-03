import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat, about its owner's work-from-home setup.
const LINE =
  "One star. He bought a mute button, yet the whole team still heard me demand breakfast. I took the chair; the meeting can wait.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 130 characters,
// and not only white space.
const length = [...LINE].length;
if (length < 1 || length > 130 || LINE.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-130 character gate`);
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output is pre-mounted in the grader sandbox; keep going.
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
