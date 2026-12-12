import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const rootDir = path.dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const indexPath = path.join(rootDir, 'dist', 'index.html');
const serverEntry = path.join(rootDir, 'dist-server', 'entry-server.js');

const { render } = await import(serverEntry);
const appHtml = render();

let html = await readFile(indexPath, 'utf8');
if (!html.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-html--> placeholder');
}
html = html.replace('<!--app-html-->', appHtml);

// Acceptance checks: the served HTML must carry the full page without
// JavaScript, and must not carry removed positioning signals.
const required = [
  'Tiago Brachini',
  'Global IT Audit Specialist · Agentic Auditor · Brazil (UTC-3)',
  'IT internal audit for cloud, SDLC and SOX',
  'Selective about next steps',
  'Bragança Paulista, São Paulo, Brazil (UTC-3)',
  'Expertise',
  'ITGC, ITAC and SOX/ICFR',
  'GRC Audit Swarm',
  'SCF Auto-Crosswalker',
  '62% of 221',
  'Personal open-source projects, built on my own time',
  'Professional Experience',
  'Nubank (NYSE: NU)',
  'Pix',
  'Open Finance',
  'Education &amp; Training',
  'Contact',
  'LinkedIn profile',
  'GitHub profile',
  'CV in English (PDF)',
  'Currículo em português (PDF)',
];
// Patterns, not literals, so a repo-wide grep for the removed signals stays clean.
const forbidden = [
  /seek\w*\s+remote/i,
  /\bIC\d\b/,
  /\d+M customers/i,
  /\d+ countries/i,
  /mail\w*:/i,
  /<noscript>/i,
];

const missing = required.filter((text) => !html.includes(text));
if (missing.length > 0) {
  throw new Error(`Pre-rendered HTML is missing required content: ${missing.join(' | ')}`);
}
const present = forbidden.filter((pattern) => pattern.test(html));
if (present.length > 0) {
  throw new Error(`Pre-rendered HTML still contains forbidden content: ${present.join(' | ')}`);
}

await writeFile(indexPath, html);
console.log(`Pre-rendered dist/index.html (${html.length} bytes, full content without JavaScript).`);
