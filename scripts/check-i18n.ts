import { readFileSync, readdirSync, existsSync } from 'node:fs';

const load = (l: string): Record<string, string> =>
  JSON.parse(readFileSync(`src/i18n/${l}.json`, 'utf8'));
const en = load('en');
const es = load('es');

const errors: string[] = [];
for (const k of Object.keys(en)) if (!(k in es)) errors.push(`es.json missing key: ${k}`);
for (const k of Object.keys(es)) if (!(k in en)) errors.push(`en.json missing key: ${k}`);
for (const [l, d] of [['en', en], ['es', es]] as const)
  for (const [k, v] of Object.entries(d)) if (!v.trim()) errors.push(`${l}.json empty: ${k}`);

const dir = (l: string) => `src/content/projects/${l}`;
if (existsSync(dir('en')) || existsSync(dir('es'))) {
  const list = (l: string) => (existsSync(dir(l)) ? readdirSync(dir(l)).filter((f) => f.endsWith('.mdx')) : []);
  const [a, b] = [list('en'), list('es')];
  for (const f of a) if (!b.includes(f)) errors.push(`missing es MDX: ${f}`);
  for (const f of b) if (!a.includes(f)) errors.push(`missing en MDX: ${f}`);
}

for (const l of ['en', 'es']) {
  const o = l === 'en' ? 'es' : 'en';
  const list = (x: string) => (existsSync(`src/content/blog/${x}`) ? readdirSync(`src/content/blog/${x}`) : []);
  for (const f of list(l)) if (!list(o).includes(f)) errors.push(`blog: ${l}/${f} has no ${o} version`);
}

const words = (mdx: string) =>
  mdx
    .replace(/^---[\s\S]*?---/, '')
    .replace(/^import .*$/gm, '')
    .replace(/<ArchitectureDiagram[\s\S]*?\/>/g, '')
    .replace(/\]\([^)]*\)/g, ']')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
for (const l of ['en', 'es']) {
  if (!existsSync(dir(l))) continue;
  for (const f of readdirSync(dir(l)).filter((x) => x.endsWith('.mdx'))) {
    const src = readFileSync(`${dir(l)}/${f}`, 'utf8');
    const n = words(src);
    if (n < 600 || n > 1000) errors.push(`${l}/${f}: ${n} words (600-1000 required)`);
    const desc = (/^description: (.*)$/m.exec(src)?.[1] ?? '').replace(/^"|"$/g, '');
    if (desc.length < 140 || desc.length > 160) errors.push(`${l}/${f}: description is ${desc.length} chars (140-160 required)`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`i18n parity OK (${Object.keys(en).length} keys)`);
