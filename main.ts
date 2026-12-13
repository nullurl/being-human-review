// Funniest one-line review of being human: a single sentence,
// 25 words or fewer, closing with a star rating. The joke treats
// the body like shipped hardware with bad maintenance terms:
// mandatory nightly downtime, leaking eyes, and a battery that
// never lasts the full day, hence two stars and no refund window.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Great concept, terrible maintenance: needs eight hours offline nightly, leaks from the eyes, and the battery dies by mid-afternoon. ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length} words=${entry.split(/\s+/).length}`);
