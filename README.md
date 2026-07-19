# Miskat Ahmmed — Portfolio

A modern, interactive personal portfolio built with React, Vite, and Framer Motion.

## Features

- **Calm space-themed backdrop** — static gradient wash, soft nebula glow, and vignette (theme-aware)
- **Foreground shooting stars** — sparse streaking stars over the content; clicks pass through
- **Dark / light theme** — toggle in the navbar, remembers your choice, respects OS preference
- **Smooth scroll-reveal animations** on every section (Framer Motion)
- **Sections** — Hero, About, Skills, Projects (with image slideshows), Research, Journey timeline, Education, Contact
- **Research section** — publications with authors, venue, status badges, tags, and an optional ORCID link
- **Glassmorphism** cards with animated neon glow borders
- **Fully responsive** with a mobile menu
- **Accessible** — respects `prefers-reduced-motion`, semantic markup, keyboard-friendly

## Prerequisites

**Node.js 18+** (Node 20 recommended). Download from https://nodejs.org (LTS).

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Customizing content

Almost all text, links, skills, projects, and research live in **one file**:

```
src/data/content.js
```

Edit `profile`, `socials`, `about`, `skills`, `projects`, `research`, `experience`,
and `education` there — no need to touch component code.

### Profile photo
The About section uses a real photo. Drop your image in `public/` and point the
`<img>` in `src/components/About.jsx` at it (e.g. `/your-photo.jpg`).

### Project images & slideshows
Each project in `content.js` can list an `images` array. Projects with 2+ images
get an auto cross-fading slideshow with clickable dots. Put the image files in
`public/` and reference them by path (e.g. `/my-screenshot.jpg`).

### Research & ORCID
Add entries to the `research` array in `content.js`. Your name is auto-bolded in
the author list. Set `profile.orcid` to your ORCID id (e.g. `0000-0000-0000-0000`)
and an ORCID badge appears under the research cards — leave it empty to hide it.

### Resume
Set `profile.resumeUrl` in `content.js` to a PDF link, then add a button wherever
you like (e.g. in the Hero).

## Tech stack

- React 18 + Vite
- Framer Motion
- Tailwind CSS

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
