import { mkdirSync, writeFileSync } from "node:fs";

// Monday is the week's reload: after the weekend the whole week
// boots up again, like a browser tab or a game level being reloaded.
// Exactly six bytes, no trailing newline — the size tie-break matters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Reload", "utf8");
