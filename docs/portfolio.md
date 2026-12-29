# Portfolio site

The site in this repo is a Vite + React single-page app. The root `README.md` is the GitHub profile and is kept separate.

```bash
npm install
cp .env.example .env
npm run dev
```

`npm run build` writes the production files to `dist/`. Vercel project **likaraynah** should use that default output and the SPA rewrite in `vercel.json`.

GitHub Pages currently publishes the repository root from `main`. After this Vite app lands, switch Pages to **GitHub Actions** so `.github/workflows/pages.yml` can publish `dist/` at `/likaraynah/`. Until that setting changes, the unbuilt root `index.html` on `*.github.io` redirects visitors to `https://likaraynah.vercel.app`.

Layout and feel are inspired by [soumyajit4419/Portfolio](https://github.com/soumyajit4419/Portfolio). The React code, styles, particle field, typewriter, and guestbook were written for this repo rather than copied from that project.

No resume file is stored in the repository, so the Resume page is omitted.
