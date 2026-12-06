# Portfolio Specification — Sat Panha

## 1. Purpose and audience

Build a professional, recruiter-friendly portfolio for Sat Panha, a Software Engineering student at the Cambodia Academy of Digital Technology (CADT).

**Professional positioning:** Software Developer | Full-Stack Development & Applied Data Science.

**Primary audience:** recruiters, engineering managers, and technical teams evaluating internship and early-career candidates in software engineering, data engineering, and applied AI.

The main experience must communicate the candidate's role, strongest projects, technical capabilities, and contact information within the first minute.

## 2. Product direction

- The root route (/) is the primary professional portfolio.
- The visual language is editorial, clean, accessible, and responsive.
- The existing 3D solar-system concept remains available as an optional experiment at /mission-control/.
- The accessible text version of that experiment remains at /flat/.
- The primary portfolio must not require WebGL, animation, or interaction to understand the candidate's experience.

## 3. Content and factual integrity

- Use the professional positioning above consistently.
- Highlight full-stack engineering, applied data science, information retrieval, and practical machine-learning work.
- Keep employer CRM work high-level. Do not publish customer names, internal data, screenshots, credentials, or proprietary implementation details.
- Do not publish personal phone numbers or residential addresses.
- Do not invent metrics, dates, certifications, proficiency levels, project outcomes, or public repository links.
- Use public repository links only when the repository is known to be public.
- Present ongoing work as ongoing and distinguish prototypes from production systems.
- Keep the English and Khmer versions aligned in meaning.
- The root portfolio content lives in content/portfolio.ts. The existing 3D experiment content lives in content/en.json and content/km.json.

## 4. Main portfolio sections

1. **Hero:** name, professional headline, concise positioning, location, education, and clear contact/work calls to action.
2. **Selected work:** AI Traffic Detection & Adaptive Control, LegalRAG, Multi-tenant CRM, and Domrov LMS. Each entry describes the problem, contribution, and technology.
3. **Experience:** CAMBODIASOFT internship, project coordination, student leadership, and coaching.
4. **About:** education, engineering approach, and collaboration style.
5. **Technical toolkit:** programming languages, frontend/mobile, backend/API, data/AI, engineering workflow, and product delivery.
6. **Contact:** email, GitHub, and LinkedIn.

## 5. Technical foundation

- Next.js App Router and TypeScript.
- React with the existing English/Khmer locale provider.
- Static export (output: "export") for straightforward hosting.
- Responsive CSS with semantic HTML and keyboard-visible focus states.
- Noto Sans Khmer for Khmer text; Inter and IBM Plex Mono for Latin text and technical labels.
- Keep the 3D experience isolated from the primary page so the main portfolio remains lightweight.

## 6. UX and accessibility

- Responsive from mobile to desktop.
- Clear navigation with working section anchors.
- Meaningful heading hierarchy and semantic landmarks.
- All external links identify their destination and open safely.
- Language switching must preserve the current page and remain keyboard accessible.
- Respect prefers-reduced-motion.
- Do not rely on color alone to communicate status.
- Ensure the primary content remains available without JavaScript-heavy 3D rendering.

## 7. Quality checks

Before merging changes, run:

~~~bash
npm run lint
npm run typecheck
npm test
npm run check:forbidden
npm run build
~~~

Also review the site at mobile and desktop widths, verify both languages, check every link, and confirm the static export contains the root and /mission-control/ routes.
