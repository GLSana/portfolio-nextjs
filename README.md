# Akila Santhush — Portfolio

Next.js 16 · React 19 · Tailwind CSS 4 · Motion

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content
All copy lives in `src/data/content.ts` — profile, stats, projects, process, experience, toolkit, education.

For each project you can add:
- `image: "/work/qriobot.png"` — a real screenshot in `public/work/` (replaces the generated cover)
- `href: "https://..."` — link to a case study / Behance / live product (adds an arrow button)
- `summary` — replace with the real problem → what you did → outcome

Set `profile.resumeUrl` to a PDF in `/public` to show a "Download CV" button.

## Deploy
Push to GitHub and import the repo on Vercel — no config needed.
