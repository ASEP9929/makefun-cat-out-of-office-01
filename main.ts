import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Auto-reply from the acting manager (cat): my human is on vacation, the sun patch is booked 9–5, tuna audits are hourly, and urgent emails will be knocked off the counter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
