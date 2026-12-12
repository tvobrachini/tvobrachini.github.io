#!/usr/bin/env node
// Decodes the public CV PDFs (stored base64 in public/ so they can be
// versioned and pushed as text) into dist/, verifying SHA-256.
// The public PDFs intentionally contain no email address or phone number.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const CVS = [
  {
    name: "Tiago_Brachini_CV_EN_2026.pdf",
    sha256: "e91e6a3e6eb12a95cafb4a7789fe9404aab6b56367a75192f3b0fc411b5a0acd",
  },
  {
    name: "Tiago_Brachini_CV_PT_2026.pdf",
    sha256: "cccbd3e0e8fb1c2afc26632da860abd38e66c48b957f0abc958aa6f5a830733f",
  },
];

for (const { name, sha256 } of CVS) {
  const b64 = readFileSync(join(root, "public", `${name}.b64`), "utf8");
  const pdf = Buffer.from(b64.replace(/\s+/g, ""), "base64");
  const actual = createHash("sha256").update(pdf).digest("hex");
  if (actual !== sha256) {
    throw new Error(`${name}: SHA-256 mismatch (got ${actual})`);
  }
  if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    throw new Error(`${name}: decoded content is not a PDF`);
  }
  writeFileSync(join(root, "dist", name), pdf);
  const copiedB64 = join(root, "dist", `${name}.b64`);
  if (existsSync(copiedB64)) rmSync(copiedB64);
  console.log(`Decoded dist/${name} (${pdf.length} bytes, sha256 verified).`);
}
