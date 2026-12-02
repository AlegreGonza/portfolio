const files = import.meta.glob<string>('../assets/logos/*.svg', { query: '?raw', import: 'default', eager: true });

const RULES: [RegExp, string][] = [
  [/Lambda/i, 'awslambda'],
  [/^API Gateway/i, 'apigateway'],
  [/^DynamoDB/i, 'dynamodb'],
  [/^CloudWatch/i, 'cloudwatch'],
  [/^SNS$/i, 'bell'],
  [/^EventBridge/i, 'zap'],
  [/^(AWS|Serverless)/i, 'aws'],
  [/^SQL Server$/i, 'sqlserver'],
  [/^Playwright$/i, 'playwright'],
  [/^Zabbix$/i, 'activity'],
  [/^Active Directory$/i, 'windows'],
  [/^(Suricata|Wazuh|TheHive|Cortex|Sysmon|Sigma|MITRE)/i, 'shield'],
  [/^Terraform$/i, 'terraform'],
  [/^Docker$/i, 'docker'],
  [/^Linux$/i, 'linux'],
  [/^Ubuntu/i, 'ubuntu'],
  [/^Windows Server$/i, 'windows'],
  [/^Proxmox$/i, 'proxmox'],
  [/^VMware$/i, 'vmware'],
  [/^VirtualBox$/i, 'virtualbox'],
  [/^Bash$/i, 'gnubash'],
  [/^PowerShell$/i, 'powershell'],
  [/^Python$/i, 'python'],
  [/^Ansible$/i, 'ansible'],
  [/^Git\/GitHub$/i, 'github'],
  [/^Grafana$/i, 'grafana'],
  [/^Kibana/i, 'kibana'],
  [/^MySQL$/i, 'mysql'],
  [/^PostgreSQL$/i, 'postgresql'],
  [/^MongoDB$/i, 'mongodb'],
  [/^Jira$/i, 'jira'],
  [/^React$/i, 'react'],
  [/^Vite$/i, 'vite'],
  [/^FastAPI$/i, 'fastapi'],
  [/^YAML/i, 'yaml'],
];

export function logoBySlug(slug: string): string | undefined {
  const raw = files[`../assets/logos/${slug}.svg`];
  return raw
    ?.replace(/<title>.*?<\/title>/, '')
    .replace('<svg', '<svg aria-hidden="true" focusable="false"')
    .replace(/\s(width|height)="[^"]*"/g, '');
}

export function logoFor(label: string): string | undefined {
  const slug = RULES.find(([re]) => re.test(label))?.[1];
  return slug ? logoBySlug(slug) : undefined;
}

// Color de marca por logo (los oscuros van aclarados para el fondo negro).
const COLORS: Record<string, string> = {
  aws: '#ff9900', awslambda: '#ff9900', apigateway: '#ff4f8b', dynamodb: '#6b7cff', cloudwatch: '#ff4f8b',
  bell: '#ff4f8b', zap: '#ff4f8b', terraform: '#a56df0', docker: '#2496ed', linux: '#fcc624', ubuntu: '#e95420',
  windows: '#0078d4', proxmox: '#e57000', vmware: '#8fa5b2', virtualbox: '#4c8dd6', gnubash: '#4eaa25',
  powershell: '#5391fe', python: '#4b8bbe', ansible: '#ee0000', github: '#f0f6fc', grafana: '#f46800',
  kibana: '#00bfb3', mysql: '#4479a1', postgresql: '#4169e1', mongodb: '#47a248', jira: '#2684ff',
  react: '#61dafb', vite: '#646cff', fastapi: '#009688', yaml: '#cb171e', sqlserver: '#cc2927',
  playwright: '#2ead33', activity: '#d40000', shield: '#45e6ff',
};

export function logoColorFor(label: string): string | undefined {
  const slug = RULES.find(([re]) => re.test(label))?.[1];
  return slug ? COLORS[slug] : undefined;
}
