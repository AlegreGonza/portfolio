import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const LIMIT = 5 * 1024;

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let failed = false;
for (const page of walk('dist').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(page, 'utf8');
  const chunks: Buffer[] = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1] ?? '';
    const type = /type="([^"]*)"/.exec(attrs)?.[1];
    if (type && type !== 'module' && type !== 'text/javascript') continue;
    const src = /src="([^"]*)"/.exec(attrs)?.[1];
    if (src?.startsWith('/')) {
      const f = join('dist', src);
      if (existsSync(f)) chunks.push(readFileSync(f));
    } else if (!src) chunks.push(Buffer.from(m[2] ?? ''));
  }
  const size = chunks.reduce((n, c) => n + gzipSync(c).length, 0);
  const ok = size <= LIMIT;
  failed ||= !ok;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${size} B gzip  ${page}`);
}
if (failed) process.exit(1);
