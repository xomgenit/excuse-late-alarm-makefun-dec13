// One line: the funniest excuse for being late.
// The joke: a software update quietly demoted the alarm from an order
// to a suggestion, so the lateness is blamed on the phone's new
// respect for the sleeper's autonomy — delivered deadpan.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my phone updated overnight and my alarm now identifies as a suggestion, so it respected my decision to keep sleeping.";

// Gate guard: one line, 1-200 characters, fail loudly if broken.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
