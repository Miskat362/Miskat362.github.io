# Miskat Ahmmed — Portfolio

A quiet, editorial portfolio set as a field notebook: warm paper, ink, hairlines and one seal-red accent.
Built with React 18, Vite and Tailwind CSS. No dark theme, no glass, no glow — see [`DESIGN.md`](./DESIGN.md).

## Features

- **Sections** — Hero, About (with live facts list), Skills, Projects, Research, Certificates, Experience, Education, Contact
- **Field-notebook design system** — paper/ink tokens, Newsreader + IBM Plex Sans/Mono, 12-column grid, ruled ledgers
- **Projects index** — 16:10 plates, manual image dots, whole-row links; newer repos show real UI captures, older ones hand-drawn diagram plates
- **Certificates** — contact sheet of five featured records (scan, title, issuer, category/date; full notes in the lightbox); full 22-certificate archive with category filters, live search and a keyboard-accessible lightbox at `#/certificates`
- **Research** — citation-style entries with accepted status, authors (own name marked), venue, abstract and keywords
- **Performance** — certificate scans compressed to ~2.2 MB total (WebP), 3.3 MB image payload overall
- **Sharing card** — 1200×630 Open Graph / Twitter image plus `Person` JSON-LD in `index.html`
- **Accessibility** — skip link, semantic landmarks, current-section nav state, focus-trapped dialog with focus return and inert background, labelled filters/search, `prefers-reduced-motion`, visible `:focus-visible` rings
- **Responsive** from 320px up; no horizontal overflow at any tested width

## Prerequisites

**Node.js 18+** (Node 20 recommended). Download from https://nodejs.org.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Customizing content

Almost all text, links, skills, projects and research live in **one file**:

```
src/data/content.js
```

Edit `profile`, `socials`, `about`, `skills`, `projects`, `research`, `certificates`,
`experience` and `education` there — no need to touch component code.

### Profile photo

The hero portrait is `public/profile.webp`, referenced from `src/components/Hero.jsx`.

### Project images

Each project has an `images` array. Two or more images get manual dots in the 16:10 frame.
Put project art in `public/projects/` and reference by path (e.g. `/projects/my-app.webp`).
Older repo plates are hand-drawn SVGs in the same paper/ink palette.

### Certificates

Add entries to the `certificates` array in `content.js` (first five on the home page, all in
the archive). Scans live in `public/certificates/`; run them through `magick input.jpg -resize '1500x1500>' -strip -quality 80 output.webp`
to keep the archive light.

### Research & ORCID

Add entries to the `research` array. Your name is marked automatically in the author list.
Set `url` on an entry to show the "Read paper" link; set `profile.orcid` to show the ORCID link.

### Resume

`profile.resumeUrl` points at the PDF in `public/`. Remove it to hide the "Download resume" link.

### Sharing metadata

`index.html` carries the description, canonical URL, Open Graph / Twitter tags and JSON-LD.
If the site URL changes, update those absolute URLs and regenerate `public/og-image.png`.

## Tech stack

- React 18 + Vite
- Framer Motion (hero entrance, scroll hairline, navbar menu, certificate lightbox)
- Tailwind CSS
- Google Fonts: Newsreader, IBM Plex Sans, IBM Plex Mono

## Deploy

The `dist/` folder is fully static — deploy to **GitHub Pages**, **Vercel**, or **Netlify**.

### GitHub Pages (configured)

A GitHub Actions workflow at `.github/workflows/deploy.yml` builds and deploys on
every push to `main`. To enable it:

1. Push this project to a GitHub repo. For a root user site, name the repo
   exactly `<username>.github.io` (keeps `base: '/'` in `vite.config.js`).
2. In the repo: **Settings → Pages → Source → "GitHub Actions"**.

Your site goes live at `https://<username>.github.io/`. Every push to `main`
redeploys automatically.

> For a **project site** (`<username>.github.io/<repo>`), set
> `base: '/<repo>/'` in `vite.config.js` before deploying.

### Vercel / Netlify

Point them at this repo — build command `npm run build`, output directory `dist`.
