// The Worst Excuse for Replying "k" to a Three-Paragraph Message.
// Writes one single-line excuse to /output/entry.txt.
// Deterministic: the same bytes on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I spent twenty minutes drafting a heartfelt reply on the bus, but a pothole launched my phone into the air, my thumb landed on send mid-flight, and three paragraphs of carefully worded feelings came out as k — which, honestly, is the most emotionally available I have ever been.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
