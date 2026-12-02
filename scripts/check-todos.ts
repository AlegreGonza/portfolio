import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const hits = walk('dist')
  .filter((f) => /\.(html|xml|txt|js|css|json)$/.test(f))
  .filter((f) => readFileSync(f, 'utf8').includes('TODO(content)'));

if (hits.length) {
  console.error(`TODO(content) in ${hits.length} file(s):\n${hits.join('\n')}`);
  if (process.argv.includes('--strict')) process.exit(1);
} else console.log('No TODO(content) in dist/');
