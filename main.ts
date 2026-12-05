import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";

const OUTPUT_FILE = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

function resolveOutputPath() {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw && raw.trim().length > 0) {
    const base = raw.trim();
    if (base.endsWith(OUTPUT_FILE)) {
      return isAbsolute(base) ? base : resolve(base);
    }
    return join(isAbsolute(base) ? base : resolve(base), OUTPUT_FILE);
  }
  return join(DEFAULT_OUTPUT_DIR, OUTPUT_FILE);
}

const ENTRY =
  "Please accept my resignation, effective 6:00 a.m. tomorrow, after six years and 2,147 snoozes. The rooster next door has agreed to take over; he has never once asked for nine more minutes.";

function checkLength(text) {
  const count = [...text].length;
  if (count < 1 || count > 199) {
    throw new Error(`entry must be 1-199 characters, got ${count}`);
  }
}

function checkSingleLine(text) {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line (no newlines)");
  }
}

function checkNotBlank(text) {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function checkUtf8(text) {
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8");
  }
  return encoded;
}

function validateEntry(text) {
  checkLength(text);
  checkSingleLine(text);
  checkNotBlank(text);
  return checkUtf8(text);
}

function main() {
  const bytes = validateEntry(ENTRY);
  const filePath = resolveOutputPath();
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, bytes);
  process.stdout.write(bytes);
}

main();
