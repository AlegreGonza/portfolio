# Portfolio — Gonzalo Alegre

Astro 7 (static) + TypeScript strict. English at `/`, Spanish at `/es/`.

```
npm install
npm run dev          # localhost:4321 (includes /styleguide)
npm run verify       # everything CI runs
```

Scripts: `check` (types + i18n parity + MDX word count), `build` (production), `build:test` (adds `/styleguide`, used by `verify`), `test:budget`, `test:a11y`, `lhci`, `images`, `og`.

## Edit text

All visible text lives in `src/i18n/en.json` and `src/i18n/es.json`. Both files must have the same keys or `npm run check` fails. Experience, education, stack groups and project card descriptions are typed data in `src/data/`.

## Add a project

1. Create `src/content/projects/en/<slug>.mdx` and `src/content/projects/es/<slug>.mdx` with the same frontmatter fields. The build fails if one is missing, if `description` is not 140–160 characters, or if the body is not 600–1000 words.
2. Add the card description key to `src/i18n/*.json` and to `PROJECT_DESCRIPTIONS` and `PROJECT_TERMINALS` (the `ls` output shown in the terminal pane) in `src/data/projects.ts`.
3. Add the new `/projects/<slug>/` and `/es/projects/<slug>/` URLs to `lighthouserc.json`.

Order on the home page comes from the `order` field.

## Update the CV

Not wired yet: add `public/cv/gonzalo-alegre-cv-en.pdf` and `-es.pdf` (without phone or email), then add a link and its size to `ContactSection.astro` and the i18n files.

## Deploy (Vercel)

1. Push the repo to GitHub and import it in Vercel. It detects Astro; `vercel.json` already sets the build, `dist/` and the security headers. No adapter is needed.
2. Production URL: Vercel exposes it during the build, so canonical, hreflang, OG and the sitemap use it. When you add a custom domain, set the `SITE_URL` environment variable (for example `https://yourdomain.com`) and redeploy.
3. After the first deploy, run `curl -I https://<your-site>/` and check the headers from `vercel.json`.
4. Vercel serves `404.html` for any missing path, in English. A Spanish 404 for `/es/...` needs a custom rule and is not set up.
5. For the domain: enable DNSSEC and a CAA record at your DNS provider, and add HSTS `preload` only when every subdomain serves HTTPS.

Decisions: `docs/adr/`. Tokens: `docs/tokens.md`.
