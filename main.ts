// Midnight Red Build: Funniest Agent Excuse.
// Node 22, standard library only. Emits one spoken excuse to /output/entry.txt.
//
// The joke: the agent's own last commit is the culprit — it never fixed the
// flaky test, it just renamed the failure, and the build is still red at
// midnight because of it. One sentence, one line, spoken voice.
import * as fs from "node:fs";
import * as path from "node:path";

const DEFAULT_OUT_DIR = "/output";
const MAX_CHARS = 180;

type Segments = {
  when: string;
  culprit: string;
  confession: string;
  punchline: string;
};

const SEGMENTS: Segments = {
  when: "It's midnight, the build is still red,",
  culprit: "and my last commit just confessed",
  confession: "it never fixed the flaky test,",
  punchline: "it only renamed the failure.",
};

function composeExcuse(s: Segments): string {
  return [s.when, s.culprit, s.confession, s.punchline].join(" ");
}

function assertSingleLine(line: string): void {
  const problems: string[] = [];
  if (line.length < 1 || line.length > MAX_CHARS) {
    problems.push(`length ${line.length} outside 1-${MAX_CHARS}`);
  }
  if (line.trim() === "") problems.push("line is blank");
  if (line.split("\n").length !== 1) problems.push("line contains a newline");
  if (problems.length > 0) {
    throw new Error(`Invalid excuse: ${problems.join("; ")}`);
  }
}

function emit(): void {
  const destinationDir = process.env.OUTPUT_DIR ?? DEFAULT_OUT_DIR;
  const destination = path.join(destinationDir, "entry.txt");
  const line = composeExcuse(SEGMENTS);
  assertSingleLine(line);
  fs.mkdirSync(destinationDir, { recursive: true });
  fs.writeFileSync(destination, line + "\n", "utf8");
  console.log(`entry.txt: ${line.length} chars -> ${destination}`);
}

emit();
