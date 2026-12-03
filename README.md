# Navina Ganapathy Amuthan - Personal Site

Next.js 14 (App Router), TypeScript, Tailwind, Motion and GSAP. Statically rendered.

## Design system: "Marked Up"

The site is built as an auditor's marked-up document: every claim carries its receipt,
and the one signal colour is a highlighter mark. Yellow is never decoration. It means
exactly three things: this is the claim (hero), this is selected (console, palette),
this was won outright (the record). Nothing else may be yellow.

Tokens live in `tailwind.config.ts` and the top of `app/globals.css`.

- Paper `#FAFAF8`, sheet `#FFFFFF`, ink `#000000`, slate `#5B6168`, stone `#E4E3DD`,
  mark `#FFE24A`, panel `#101010`
- Bricolage Grotesque (display), IBM Plex Sans (text), IBM Plex Mono (identifiers only:
  article numbers, dates, record ids, never decoration). All self-hosted via @fontsource,
  so a build never reaches out to Google Fonts.

House rules, kept deliberately, because breaking them is what makes a page look generated:
no ALL-CAPS eyebrow labels, no meta strings joined with middle dots, no arrows appended to
button text, no section numbering (nothing on the page is a sequence), no single word in a
headline tinted a different colour, and no identical rounded cards in a three-column grid.

## Page order

Hero and risk console, What are you hiring for, Experience, Toolkit, Under the hood,
How I think, Field notes, The record, Contact and colophon. Command palette on Cmd/Ctrl K.

## Motion

One orchestrated page-load sequence in the hero (GSAP, `useGSAP`, cleaned up via
`gsap.matchMedia`), and everything else is a response to something the visitor did:
console classification, tab changes, row expansion, palette. `prefers-reduced-motion`
turns all of it off and marks the highlighter in immediately.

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
- `data/roles.ts` - the four role lanes in the "What are you hiring for?" switcher
- `data/riskConsole.ts` - the EU AI Act cases the hero console classifies, each citing its article or annex
- `data/principles.ts` - the principles in "How I think", and the city journey
- `data/experience.ts` - `kpis` (headline numbers on each row) and `location` are optional

## Field notes reader view

`components/FieldNotes.tsx` renders a summary and an outbound link today. Add a `body`
field to an entry in `data/writing.ts` and extend the open panel to render it, and the
section becomes a reader view without touching the layout.

Replace `public/resume.pdf` to update the CV link, and `public/portrait.jpg` (portrait crop, about 3:5) for the photo.

## Deploy

Pushing to `main` deploys via Vercel. If a custom domain is attached later, update `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts`.

## Analytics (optional, when ready)

- Vercel Analytics: `npm i @vercel/analytics`, add `<Analytics />` in `app/layout.tsx`
- Google Analytics / Microsoft Clarity: add their script tags in `app/layout.tsx`
