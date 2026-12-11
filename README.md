# Navina Ganapathy Amuthan - Personal Site

Next.js 14 (App Router), TypeScript, Tailwind, Motion and GSAP. Statically rendered.

## Design system: "The Casebook"

An old firm's ledger kept by a scholar: iron-gall ink on parchment, leather-bound dark
panels, brass fittings, a turmeric highlighter for the one claim, and maroon for seals.
South Indian notes are used sparingly: a pulli kolam drawn in code (`components/Ornaments.tsx`),
a stepped temple-border edge under the sticky header, and the kolam on the casebook cover
and footer.

Tokens live in `tailwind.config.ts` and the top of `app/globals.css`.

- Paper `#F3EAD6`, sheet `#FBF6EA`, ink `#26190F`, slate `#6A5643`, stone `#D5C29C`,
  mark (turmeric) `#E2A43A`, panel (leather) `#2A1B13`, maroon `#7A2230`, brass `#B08A4E`,
  verdigris `#3F6B5E`
- Fraunces (display), EB Garamond (text), IBM Plex Mono (identifiers and code),
  IM Fell English SC (small-caps labels only). All self-hosted via @fontsource.

## The casebook (`/projects`)

`components/casebook/` renders every project as a case in an antique book: a leather cover
that opens, two-page spreads that turn in 3D (arrow keys, swipe, buttons, contents links,
shelf ribbons), shelves and search, a recruiter shortlist kept in localStorage that drafts an
email, a terminal drawer per case, and a plain ledger view for a quick scan. On small screens
it becomes a single turning page. `prefers-reduced-motion` swaps pages without animation.
Deep links such as `/projects#work-aief` open the book at that case.

Cases live in `data/cases.ts`. The richest entries reuse `data/projects.ts`; the rest were
filed from public GitHub repositories. Add a case by adding an object there.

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
- `data/cases.ts` - the casebook: every project, its shelf, stamp and links
- `data/projects.ts` - long-form write-ups that the casebook and home page reuse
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
