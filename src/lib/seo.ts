import type { Locale } from '@i18n/index.ts';
import { GITHUB_URL, LINKEDIN_URL } from './site.ts';

const PERSON = (site: URL, locale: Locale) => ({
  '@type': 'Person',
  '@id': new URL('/#person', site).href,
  name: 'Gonzalo Alegre',
  jobTitle: locale === 'en' ? 'Infrastructure, Cloud & Security' : 'Infraestructura, Cloud y Seguridad',
  url: new URL('/', site).href,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  address: { '@type': 'PostalAddress', addressLocality: 'Corrientes', addressCountry: 'AR' },
  knowsLanguage: ['es', 'en', 'pt'],
});

export function homeJsonLd(site: URL, url: string, locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', url, inLanguage: locale, mainEntity: { '@id': new URL('/#person', site).href } },
      PERSON(site, locale),
    ],
  };
}

export function caseJsonLd(
  site: URL,
  locale: Locale,
  c: { title: string; description: string; url: string; stack: string[]; repoUrl: string | null },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: c.title,
    description: c.description,
    url: c.url,
    inLanguage: locale,
    keywords: c.stack.join(', '),
    author: { '@id': new URL('/#person', site).href },
    ...(c.repoUrl ? { sameAs: c.repoUrl } : {}),
  };
}
