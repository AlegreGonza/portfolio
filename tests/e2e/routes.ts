import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

export const ROUTES = walk('dist')
  .filter((f) => f.endsWith('.html'))
  .map((f) => '/' + f.replace(/^dist[\\/]/, '').replace(/\\/g, '/').replace(/index\.html$/, ''));
