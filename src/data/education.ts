import type { Key } from '@i18n/index.ts';

export interface Course {
  title: Key;
  issuer: string;
  detail?: Key;
  logo: 'unne' | 'devlights';
  inProgress?: true;
}

export const COURSES: Course[] = [
  { title: 'education.unne.title', issuer: 'Universidad Nacional del Nordeste (UNNE)', logo: 'unne', inProgress: true },
  { title: 'education.devlights.title', issuer: 'DEVLIGHTS', detail: 'education.devlights.detail', logo: 'devlights' },
];
