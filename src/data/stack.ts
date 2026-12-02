import type { Key } from '@i18n/index.ts';

export interface StackGroupData {
  id: string;
  name: Key;
  tags: string[];
}

export const STACK: StackGroupData[] = [
  {
    id: 'cloud',
    name: 'stack.cloud',
    tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch', 'SNS', 'Terraform', 'Docker', 'Serverless'],
  },
  {
    id: 'networking',
    name: 'stack.networking',
    tags: ['TCP/IP', 'DNS', 'DHCP', 'SSH', 'VPN', 'Routers/switches/Wi-Fi', 'Host firewall', 'Suricata', 'Wazuh'],
  },
  {
    id: 'virtualization',
    name: 'stack.virtualization',
    tags: ['Proxmox', 'VMware', 'VirtualBox', 'Network segmentation', 'Snapshots', 'Backups'],
  },
  {
    id: 'systems',
    name: 'stack.systems',
    tags: ['Ubuntu Server', 'Windows Server', 'Active Directory', 'GPO', 'LAPS', 'Protected Users', 'Least privilege'],
  },
  {
    id: 'scripting',
    name: 'stack.scripting',
    tags: ['Bash', 'PowerShell', 'Python', 'Ansible', 'Git/GitHub', 'REST APIs'],
  },
  {
    id: 'monitoring',
    name: 'stack.monitoring',
    tags: ['Zabbix', 'Grafana', 'CloudWatch', 'Kibana/Elastic', 'SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB'],
  },
];
