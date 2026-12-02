import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const W = 1200;
const H = 630;
const CARDS = {
  en: { role: '> Infrastructure, Cloud & Security' },
  es: { role: '> Infraestructura, Cloud y Seguridad' },
} as const;

mkdirSync('public/og', { recursive: true });
for (const [locale, c] of Object.entries(CARDS)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#020a05"/>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" fill="none" stroke="#2e8b4f" stroke-width="1"/>
  <g font-family="Consolas, 'DejaVu Sans Mono', monospace" fill="#3dff7f">
    <text x="80" y="320" font-size="96" font-weight="700">GONZALO ALEGRE</text>
    <text x="80" y="390" font-size="34" fill="#78c48f">${c.role.replace(/&/g, '&amp;')}</text>
  </g>
</svg>`;
  await sharp(Buffer.from(svg)).png({ palette: true }).toFile(`public/og/og-${locale}.png`);
  console.log(`public/og/og-${locale}.png`);
}
