# Portfolio Setup & Deployment Guide

This document covers local development, content updates, resume compilation, and GitHub Pages deployment for `CLakshmiAravind.github.io`.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Type-checks + builds static site to dist/
```

## How to Update Content

- **Profile, Experience & Skills:** Edit `src/data/profile.ts`.
- **Add / Update a Project:** Create or edit a `.md` file in `src/content/projects/`.
- **Write a Blog Post:** Create a `.md` file in `src/content/blog/` (it automatically appears on `/blog` and `/rss.xml`).
- **Add Profile Photo & Resume:**
  - Place your headshot at `public/mypic.jpeg` (or update `avatarPath` in `src/data/profile.ts`).
  - Place or replace your CV at `public/resume.pdf` (served at `/resume.pdf` and linked from the Hero section).
- **Change Theme Colors:** Edit the CSS variables at the top of `src/styles/global.css`.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named `CLakshmiAravind.github.io` (GitHub Free requires public repos for GitHub Pages; private repos require GitHub Pro/Team/Enterprise).
2. Push this folder to `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/CLakshmiAravind/CLakshmiAravind.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Every subsequent `git push` to `main` automatically runs `.github/workflows/deploy.yml` and updates `https://CLakshmiAravind.github.io`.
