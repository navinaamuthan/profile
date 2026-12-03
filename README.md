# Navina Ganapathy Amuthan - Personal Site

Personal site. Next.js 14 (App Router), TypeScript, TailwindCSS, statically rendered.

Design: "Chennai marigold meets Liffey blue". Fraunces (display serif), Inter (body), JetBrains Mono (metadata), self-hosted via @fontsource so builds need no Google Fonts fetch. Tokens live in `tailwind.config.ts` and the top of `app/globals.css`.

Page order: Hero · Role fit ("What are you hiring for?") · Receipts · Experience · Selected work · How I work + first 90 days · Chennai to Dublin · Toolkit · Recognition · Writing · Contact, plus the floating Ask Navi widget.

The previous, more animated version of the site lives on the `old-ui` branch.

## Run locally

```bash
npm install
npm run dev
```

## Update content

All content lives in `/data`. Components never need touching for content changes:

- `data/personal.ts` - name, contact, intro paragraphs, work authorisation
- `data/experience.ts` - one entry per role (company / role / period / summary)
- `data/projects.ts` - projects; `flagship`/`featured` control which get the full write-up
- `data/writing.ts` - articles (add new objects for new posts)
- `data/awards.ts` - recognition list
- `data/skills.ts` - skill categories; skills with a `projects` array link to project cards
- `data/qa.ts` - everything Navi (the terminal widget) can answer, plus its keyword matcher
- `data/roles.ts` - the four role lanes in the "What are you hiring for?" switcher
- `data/principles.ts` - How I work principles, the first-90-days plan, and the city journey
- `data/experience.ts` - `kpis` (headline numbers on each row) and `location` are optional

## Navi, the terminal widget

Navi is deliberately not an LLM: it is a deterministic keyword matcher over `data/qa.ts`,
so it can never invent facts. To teach it a new answer, add an entry there. If a real
model is ever wanted, swap the `answer()` call in `components/Terminal.tsx` for an API
route and keep `data/qa.ts` as the grounding document.

Replace `public/resume.pdf` to update the CV link, and `public/portrait.jpg` (portrait crop, about 3:5) for the photo.

## Deploy

Pushing to `main` deploys via Vercel. If a custom domain is attached later, update `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts`.

## Analytics (optional, when ready)

- Vercel Analytics: `npm i @vercel/analytics`, add `<Analytics />` in `app/layout.tsx`
- Google Analytics / Microsoft Clarity: add their script tags in `app/layout.tsx`
