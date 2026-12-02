import en from './en.json';
import es from './es.json';

export type Locale = 'en' | 'es';
export type Dict = typeof en;
export type Key = keyof Dict;

const dicts: Record<Locale, Dict> = { en, es };

export function t(locale: Locale, key: Key): string {
  return dicts[locale][key];
}
