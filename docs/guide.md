# Sat Panha Portfolio

A bilingual professional portfolio built with Next.js, TypeScript, and React.

## Routes

- / — Primary professional portfolio for recruiters and engineering teams.
- /mission-control/ — Optional interactive 3D solar-system portfolio experiment.
- /flat/ — Accessible text-first version of the 3D experiment.

## Run locally

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

## Checks

~~~bash
npm run lint
npm run typecheck
npm test
npm run check:forbidden
npm run build
~~~

## Content

- content/portfolio.ts contains the primary portfolio copy in English and Khmer.
- content/en.json and content/km.json contain the secondary Mission Control experience.
- Keep the English and Khmer versions consistent.
- Do not invent project metrics, dates, credentials, proficiency levels, or repository links.
- Keep employer work high-level and do not publish proprietary information.

## Deployment

The project uses Next.js static export (output: "export"). Deploy the generated out/ directory on a static hosting provider that supports Next.js exported sites. For Vercel, connect this repository and use the repository root as the project root.

The /mission-control/ route is optional and should never block access to the primary portfolio.
