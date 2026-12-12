# tvobrachini.github.io

My personal portfolio website built to showcase my experience as an IT auditor and my expertise bridging the gap between technical operations and business risk.

## Overview
This site highlights my background in IT controls, cloud security and SDLC governance across PwC and three publicly listed fintechs (Nubank, MercadoLibre, StoneCo). It also serves as a showcase for my open-source projects, including the [GRC Audit Swarm](https://github.com/tvobrachini/grc-audit-swarm) audit automation research prototype and the [SCF Auto-Crosswalker](https://github.com/tvobrachini/scf-auto-crosswalker) GRC assistant.

## Tech Stack
The site is built with modern web technologies:
*   **React** for building the interactive user interface, pre-rendered to static HTML at build time and hydrated in the browser.
*   **Vite** as a fast and lean frontend tooling framework, including the SSR build used only for pre-rendering.
*   **TypeScript** for robust typing.
*   **Tailwind CSS** for rapid and flexible styling.
*   **Lucide React** for lightweight, consistent SVG icons.
*   **GitHub Actions CI/CD** for automated deployments to GitHub Pages.

## Core Features
*   **Responsive Design:** Fully accessible across all devices from desktop to mobile.
*   **Plain, synchronized layout:** Tailwind CSS with a dark palette; hero, expertise, personal projects, experience and contact share one positioning source in `src/data/portfolio.ts`.
*   **Pre-rendered HTML:** `npm run build` renders the React app into `dist/index.html` (`scripts/prerender.mjs`), so crawlers, ATS fetchers and no-JavaScript readers see the full page. The build fails if required content is missing or removed positioning signals return.
*   **Interactive Timeline:** A custom-built experience timeline displaying my professional journey.
*   **PDF CVs and print styles:** English and Portuguese CV downloads in the hero, plus a print stylesheet so printing the page (Ctrl+P) gives a clean résumé.
*   **Automated Deployments:** Pushes to the `main` branch automatically trigger a GitHub Actions workflow to build and deploy the site using `npm run build`.

## Getting Started Locally
To run this project locally on your machine:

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

Public CV PDFs are stored base64-encoded in `public/*.pdf.b64` and decoded into `dist/` during `npm run build` (SHA-256 verified by `scripts/decode-public-cvs.mjs`). The public versions intentionally omit email and phone; contact is via LinkedIn.
