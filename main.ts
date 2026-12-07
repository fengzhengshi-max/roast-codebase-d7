import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your 4,000-line utils file has a function called doStuff2_final_FINAL and a TODO from 2019 that says 'fix later' — later is in second grade now and still hasn't fixed it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
