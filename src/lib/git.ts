import { execSync } from 'node:child_process';

export function revision(): { date: Date; hash: string | null } {
  try {
    const out = execSync('git log -1 --format=%cI%n%h', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
      .split('\n');
    return { date: new Date(out[0] ?? ''), hash: out[1] ?? null };
  } catch {
    return { date: new Date(), hash: null };
  }
}
