# tvobrachini.github.io

Source code for my portfolio site, [tvobrachini.github.io](https://tvobrachini.github.io).

## Overview

The site covers my IT audit experience at PwC, Nubank, Mercado Livre and Stone, my expertise and education, and two personal open-source projects: [GRC Audit Swarm](https://github.com/tvobrachini/grc-audit-swarm), an IT audit workflow research prototype, and [SCF Auto-Crosswalker](https://github.com/tvobrachini/scf-auto-crosswalker), a control-mapping and gap-analysis tool.

## How it works

- React and TypeScript, built with Vite and styled with Tailwind CSS.
- The summary, expertise, project and experience text comes from `src/data/portfolio.ts`.
- `npm run build` renders the app into `dist/index.html` (`scripts/prerender.mjs`), so crawlers and readers without JavaScript get the full page. The build fails if required content is missing or removed wording returns.
- The public CV PDFs are stored base64-encoded in `public/*.pdf.b64`. The build decodes them into `dist/` and verifies their SHA-256 (`scripts/decode-public-cvs.mjs`). They intentionally omit email and phone. Contact is via LinkedIn.
- A print stylesheet formats the page for `Ctrl+P`.
- Pushes to `main` build and deploy the site to GitHub Pages with GitHub Actions.

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/tvobrachini/tvobrachini.github.io.git
   cd tvobrachini.github.io
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Build the production bundle:
   ```bash
   npm run build
   ```

## License
© 2026 Tiago Brachini. All rights reserved.
