import uptimeSentinel from '../assets/images/projects/uptime-sentinel.png';
import tracewell from '../assets/images/projects/tracewell.png';
import socHomeLab from '../assets/images/projects/soc-home-lab.webp';

// bg: color de relleno del recuadro cuando la imagen no llena todo el alto de la tarjeta.
export const PROJECT_IMAGES: Record<string, { src: ImageMetadata; bg: string }> = {
  'uptime-sentinel': { src: uptimeSentinel, bg: '#f4f5fb' },
  tracewell: { src: tracewell, bg: '#04161a' },
  'soc-home-lab': { src: socHomeLab, bg: '#050c1a' },
};

import type { Key } from '@i18n/index.ts';

export const PROJECT_DESCRIPTIONS: Record<string, Key> = {
  'uptime-sentinel': 'projects.uptime.description',
  'soc-home-lab': 'projects.soc.description',
  tracewell: 'projects.tracewell.description',
};

export interface TerminalData {
  command: string;
  lines: string[];
}

export const PROJECT_TERMINALS: Record<string, TerminalData> = {
  'uptime-sentinel': {
    command: 'ls infra/envs/dev',
    lines: ['alerts.tf', 'api.tf', 'logging.tf', 'main.tf', 'monitor.tf', 'schedule.tf', 'targets.tf', 'variables.tf'],
  },
  'soc-home-lab': {
    command: 'ls incident-reports',
    lines: [
      'case-01-bruteforce-exfiltration',
      'case-02-sudo-credential-dumping',
      'case-03-gtfobins',
      'case-04-active-response-ssh-bruteforce',
      'case-05-ad-dcsync-golden-ticket',
      'case-06-llmnr-nbtns-mdns-poisoning',
    ],
  },
  tracewell: {
    command: 'ls rules',
    lines: [
      'beaconing.yaml',
      'brute_force_remote.yaml',
      'dga_nxdomain.yaml',
      'dns_suspicious.yaml',
      'dns_unusual_resolver.yaml',
      'ftp_cleartext.yaml',
      'host_sweep.yaml',
      'icmp_tunnel.yaml',
      'large_upload.yaml',
      'malicious_ja4.yaml',
      'port_scan.yaml',
      'smb_rpc_lateral.yaml',
      'suspicious_ports.yaml',
      'syn_flood.yaml',
      'tls_certificate.yaml',
      'user_agent_scanner.yaml',
      'user_agent_script.yaml',
    ],
  },
};
