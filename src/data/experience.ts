import type { Key } from '@i18n/index.ts';

export interface Job {
  org: string;
  role: Key;
  start: string;
  end: string;
  partTime?: true;
  bullets: Key[];
  tags: string[];
}

export const JOBS: Job[] = [
  {
    org: 'Pampa Net (ISP)',
    role: 'experience.pampa.role',
    start: '2024-01',
    end: '2026-03',
    bullets: ['experience.pampa.b1', 'experience.pampa.b2', 'experience.pampa.b3', 'experience.pampa.b4', 'experience.pampa.b5'],
    tags: ['Zabbix', 'Grafana', 'Kibana/Elastic', 'Jira', 'Zoho Desk', 'SQL Server', 'ISPCube', 'REST APIs', 'MCP', 'Claude Code'],
  },
  {
    org: 'NeaComputación',
    role: 'experience.nea.role',
    start: '2021-12',
    end: '2023-10',
    partTime: true,
    bullets: ['experience.nea.b1', 'experience.nea.b2'],
    tags: ['Linux', 'Windows Server', 'TCP/IP', 'Backups'],
  },
];
