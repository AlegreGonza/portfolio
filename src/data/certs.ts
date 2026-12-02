import type { Key } from '@i18n/index.ts';

export interface Cert {
  title: string;
  issuer: string;
  logo?: string;
  image?: string;
  brand?: string;
  monogram: string;
  skills?: Key;
}

export const CERTS: Cert[] = [
  {
    title: 'Fortinet Certified Fundamentals in Cybersecurity',
    issuer: 'Fortinet',
    logo: 'fortinet',
    brand: 'fortinet',
    monogram: 'F',
  },
  {
    title: 'NSE 2 in Cybersecurity',
    issuer: 'Fortinet',
    logo: 'fortinet',
    brand: 'fortinet',
    monogram: 'F',
  },
  {
    title: 'NSE 3 in Cybersecurity',
    issuer: 'Fortinet',
    logo: 'fortinet',
    brand: 'fortinet',
    monogram: 'F',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco',
    logo: 'cisco',
    brand: 'cisco',
    monogram: 'C',
    skills: 'cert.networkingBasics.skills',
  },
  {
    title: 'Cisco + Splunk',
    issuer: 'Cisco Networking Academy',
    logo: 'cisco',
    brand: 'cisco',
    monogram: 'C',
  },
  {
    title: 'AWS',
    issuer: 'Código Facilito',
    image: 'codigo-facilito',
    brand: 'codigo',
    monogram: 'CF',
  },
  {
    title: 'Fundamentos de AWS',
    issuer: 'Código Facilito',
    image: 'codigo-facilito',
    brand: 'codigo',
    monogram: 'CF',
  },
  {
    title: 'Desarrollo de software con Claude Code',
    issuer: 'Código Facilito',
    image: 'codigo-facilito',
    brand: 'codigo',
    monogram: 'CF',
  },
  {
    title: 'Backend Python',
    issuer: 'Código Facilito',
    image: 'codigo-facilito',
    brand: 'codigo',
    monogram: 'CF',
  },
];
