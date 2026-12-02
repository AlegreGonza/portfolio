# Design tokens

Contrast ratios use the WCAG 2.x formula. Source of truth: `src/styles/tokens.css`.

| Token | Value | on #020a05 | on #061509 | on #0a2210 | Use |
|---|---|---|---|---|---|
| `--bg-primary` | #020a05 | — | — | — | Page background (never #000000) |
| `--bg-surface` | #061509 | — | — | — | Cards, frames |
| `--bg-hover` | #0a2210 | — | — | — | Card hover |
| `--text-primary` | #3dff7f | 15.08 | 14.13 | 12.66 | Headings and body |
| `--text-secondary` | #78c48f | 9.63 | 9.02 | 8.08 | Meta, descriptions, labels |
| `--border-muted` | #14361f | 1.50 | 1.41 | 1.26 | Decorative only |
| `--border-interactive` | #2e8b4f | 4.70 | 4.40 | 3.94 | Component borders, never text |
| `--inverse-bg` / `--inverse-text` | #3dff7f / #020a05 | 15.08 | — | — | Active chip, primary button |

`--glitch-a` (#00ffd0) and `--glitch-b` (#b6ff00) are used only for the decorative glitch layers on the hero name, which are `aria-hidden`.
