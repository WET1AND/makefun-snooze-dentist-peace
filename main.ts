// Revision after running the entry: 139/200 verified, kept.
// Entry: excuse for hitting snooze, cap 200 chars.
// Six candidates were self-ranked in candidates.md;
// the dentist peace-talks line won on fresh angle.
// It asks the alarm for five more minutes up front,
// exactly as the brief requires, in one sentence.
// Negotiating peace between teeth and dentist is a
// dream only a sleepy person would report as urgent.
// Molars going back to war is the clean end reversal.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Please, five more minutes: I was mid-dream negotiating peace between my teeth and the dentist, and if I wake now the molars go back to war.";
const CAP = 200;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
