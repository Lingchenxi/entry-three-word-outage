// Three-Word Outage Alert — make.fun entry.
// Three-word alert plus a parenthetical, at most 140 chars.
// Angle: the cache, famous for remembering, forgets to help.
// Form first: exactly three words before the parenthesis.
// The parenthetical carries the joke, so it must be sharp.
// Caches are every on-call engineer's unreliable narrator.
// Personifying it gives the alert a culprit with a face.
// Short enough to read at 3 a.m. through one open eye.
// Rhythm check: blunt alert, then the wry explanation.
// Second pass will re-verify the three-word form.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "Cache Said No (it remembered everything except how to help)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final pass 2026-12-18: three words verified, length fine,
// and the memory joke needs no extra decoration.
// Every engineer has been betrayed by a helpful cache.
// Submitting this version for the next blind round.
