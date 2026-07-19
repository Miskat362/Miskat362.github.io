# Miskat Ahmmed — Portfolio

A modern, interactive, galaxy-themed personal portfolio built with React, Three.js, and Framer Motion.

## Features

- **Animated galaxy background** — a swirling 3D particle galaxy + distant starfield (React Three Fiber) with subtle mouse parallax
- **Smooth scroll-reveal animations** on every section (Framer Motion)
- **Sections** — Hero, About, Skills, Projects (from real GitHub repos), Journey timeline, Contact
- **Glassmorphism** cards with animated neon glow borders
- **Fully responsive** with a mobile menu
- **Accessible** — respects `prefers-reduced-motion`, semantic markup, keyboard-friendly

## Prerequisites

You need **Node.js 18+** installed. It is not currently on this machine.
Download it from https://nodejs.org (LTS), then reopen your terminal.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Customizing content

All text, links, skills, and projects live in **one file**:

```
src/data/content.js
```

Edit `profile`, `socials`, `about`, `skills`, `projects`, and `experience` there —
no need to touch component code.

### Add your photo
The About section currently uses an "MA" monogram orb. To use a real photo,
drop an image in `public/` and swap the monogram `<div>` in
`src/components/About.jsx` for an `<img src="/your-photo.jpg" />`.

### Add your resume
Set `profile.resumeUrl` in `content.js` to a PDF link, then add a button
wherever you like (e.g. in the Hero).

## Tech stack

- React 18 + Vite
- @react-three/fiber & @react-three/drei (Three.js)
- Framer Motion
- Tailwind CSS

## Deploy

The `dist/` folder is static — deploy it to **Vercel**, **Netlify**, or
**GitHub Pages**. For Vercel/Netlify, just point them at this repo; the
build command is `npm run build` and the output directory is `dist`.
