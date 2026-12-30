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
    sha256: "4c1494900bd02bf38ea0c0c81bbf0dd7446ea3bbc010f4ab9f6c0d3d53800c43",
  },
  {
    name: "Tiago_Brachini_CV_PT_2026.pdf",
    sha256: "7f6c26d51910868bae7be589c05279d7e17cfe04f422a662dffce56aa8fe0372",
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
