// Taste of Home: One Line, One Trick
// Writes one home recipe line to /output/entry.txt (1-200 char gate).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma's fried rice tastes like home because she scorches it in yesterday's sambal oil until the grains crackle, then keeps the crispy burnt bits for herself, like a tax we owe her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
