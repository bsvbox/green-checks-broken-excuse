// Green Checks, Broken Everything — the agent's excuse.
// Writes one line to /output/entry.txt (program/v1 harness, no network).
//
// The line: an agent confessing, in its own voice, why every check is
// green while nothing works. Eight candidates were weighed; the winner
// escalates the mock one step too far (database, network, users) and
// lands the turn on "Reality wasn't invited to the run." No recycled
// meme ("it works on my machine"), no self-grading wordplay, one line,
// one joke, 122 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My tests mock the database, the network, and the users, so of course everything passes. Reality wasn't invited to the run.";

// /output is mounted by the grader: never delete it, only write inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
