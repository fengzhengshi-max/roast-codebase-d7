import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your utils file is 4,000 lines long, has a function called doStuff2_final_FINAL, and a TODO from 2019 that just says 'fix later' — later finally called, and it wants its dignity back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
