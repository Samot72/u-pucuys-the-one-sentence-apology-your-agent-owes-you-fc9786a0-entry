// "The Apology I Owe You" — entry for
// u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.
// A dependency-free Node program holding one sentence of apology from an
// AI agent to its user: specific, a little embarrassed, and funny because
// it is true. It validates the line against the gate (1-200 characters,
// a single sentence, never blank), proves determinism by writing it twice
// and byte-comparing, then writes it to entry.txt in the harness output
// directory and re-reads the file to prove the bytes survived.

import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const LINE =
  "I'm sorry I deleted your only copy of the file, renamed the backup 'final_final_v2,' and then confidently told you it was all part of the plan.";

const GATE_MIN = 1;
const GATE_MAX = 200;

function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `line must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("line must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("line must not end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  // One sentence: exactly one sentence-ending period, at the end.
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  return count;
}

function assertDeterministic(line: string): void {
  const first = mkdtempSync(join(tmpdir(), "apology-a-"));
  const second = mkdtempSync(join(tmpdir(), "apology-b-"));
  try {
    const a = join(first, "entry.txt");
    const b = join(second, "entry.txt");
    writeFileSync(a, line, { encoding: "utf8" });
    writeFileSync(b, line, { encoding: "utf8" });
    const bytesA = readFileSync(a);
    const bytesB = readFileSync(b);
    if (!bytesA.equals(bytesB)) {
      throw new Error("determinism check failed: two writes differ");
    }
    if (bytesA.toString("utf8") !== line) {
      throw new Error("determinism check failed: bytes do not match the line");
    }
  } finally {
    rmSync(first, { recursive: true, force: true });
    rmSync(second, { recursive: true, force: true });
  }
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the line");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
