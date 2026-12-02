# 0001 — Astro static output instead of Next.js

Status: accepted (2026-12-01)

Next.js 16 ships about 135 KB gzip of JS on a minimal page; the budget is 5 KB per page. Astro ships about 0.3 KB for the same page. The site is static content with a few small interactions, so a UI framework runtime adds cost and no value.

Consequence: interactivity is vanilla typed `<script>`; no React.
