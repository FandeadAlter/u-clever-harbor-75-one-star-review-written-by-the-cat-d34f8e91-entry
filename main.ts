import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: human stole my sunbeam, calls it a desk, ignores me on calls, then asks why I'm on camera.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
