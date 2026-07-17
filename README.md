# Samuel Menaged portfolio

This repository contains my portfolio, detailed engineering case studies, home lab notes, and current resume.

## Local development

Requirements:

- Node.js 22.13 or newer
- npm

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm test
```

`npm test` creates a static export in `out/` and verifies the portfolio and case-study pages from the generated HTML.

## GitHub Pages

Before the first deployment, configure the repository's Pages build source as GitHub Actions. The workflow in `.github/workflows/deploy-pages.yml` then builds and deploys the static export whenever `main` is updated. It reads the Pages URL and base path from GitHub, so the same source can be hosted at an account root or under a project path.

The intended public URL for this repository is `https://samuelmm97.github.io/`.
