// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// A small deterministic program: writes one line — the resignation letter
// of an alarm clock that has finally had enough of its owner — to
// /output/entry.txt. No network, no randomness, no dependencies.
// Final text (161 chars, Hermes pick C, 6 Dec 2026): seven years of 6 a.m.
// alarms, repaid in snooze-button violence; last day Friday.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Effective today, I resign: seven years waking you at 6 a.m., repaid in snooze-button violence. Last day Friday — I leave the sunrise to someone you respect.";

// Validation guard: the line must be one line, 1–199 chars, with no
// leading/trailing whitespace, before anything is written — the gate
// rejects anything outside that range.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(
    `ENTRY must be 1–199 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
