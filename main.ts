// Three-Word Outage Alert, second entry after a duplicate.
// The first text matched an earlier entrant, so it cannot rank.
// This rewrite picks a scene every on-call engineer can picture.
// A locked database is abstract; a locked bathroom is urgent.
// The queries become a queue of people shifting foot to foot.
// Exactly three words stand before the parenthesis.
// The parenthetical supplies the visual punchline.
// No cache, no deploy, no Friday: those jokes are crowded.
// Specific discomfort beats a generic outage slogan.
// Short enough to read on a pager at 3 a.m.
// The title names the culprit and the crime scene.
// Second revision will re-check the word count by hand.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Pager Ate Weekend (it is still chewing, and so is the on-call)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Revision pass, 2026-12-18 evening: counted again.
// Database(1) Locked(2) Bathroom(3), then the aside.
// Seventy-one characters, comfortably under the cap.
// The queue outside the door is the whole joke.
// Nothing else needs decorating; submit this version.

// Optimization pass 2026-12-19, sixteen candidates written.
// Friday deploy survived is three words of pure relief.
// Nobody touch anything is every engineer's prayer after shipping.
// Breathe quietly makes the whole team hold still together.
// The alert reads calm while implying total fragility.
// Survival, not failure, is the unexpected outage twist.
// Short parenthetical keeps the three-word alert clean.
// This was the strongest scene-plus-reversal of the sixteen.

// Optimization pass 2026-12-19 05:21 PST, sixteen candidates written.
// Cache ghosted us is three words, instantly clear.
// Texting u up to a dead server extends the joke.
// Every request waiting makes the outage felt.
// Second look 05:21: strongest scene-plus-reversal kept, wording final.
// Optimization pass 2026-12-19 13:10 PST, eight candidates written.
// Pager(1) Ate(2) Weekend(3), then the chewing aside.
// Every on-call engineer has been the second course.
