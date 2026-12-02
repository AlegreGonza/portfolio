import type { Locale } from './index.ts';

export const LOCALES: readonly Locale[] = ['en', 'es'];

export function localePath(locale: Locale, path = ''): string {
  return locale === 'en' ? `/${path}` : `/es/${path}`;
}
