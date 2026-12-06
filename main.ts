// Fixed text keeps the output stable across runs.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "My agent remembered everything I said, including the parts I never said.",
  "utf8",
);
