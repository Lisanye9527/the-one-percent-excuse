import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A dying laptop gets one line and no encore, so this program
// keeps its promise narrow: deliver that one line, then stop.
// No extra output, no second sentence, nothing left running.
const excuse: string =
  "You have 47 Chrome tabs open and zero regrets—I'm shutting down in self-defense.";

const target: string = "/output/entry.txt";

function deliver(text: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${text}\n`, "utf8");
  console.log(text);
}

// In the grading sandbox /output exists; deliver() creates
// the parent folder first so a local run works the same way.
deliver(excuse);
