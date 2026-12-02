# 0002 — Vercel for hosting

Status: accepted (2026-12-01)

The output is fully static, so Vercel needs no adapter: it detects Astro and serves `dist/`. Security headers live in `vercel.json` (Vercel ignores `_headers`).

The site URL comes from `SITE_URL`, or from `VERCEL_PROJECT_PRODUCTION_URL` when it is not set, so canonical, hreflang, OG and the sitemap match the real domain.

Replaces the earlier Cloudflare Workers plan. Cloudflare can still be used for DNS and Web Analytics.
