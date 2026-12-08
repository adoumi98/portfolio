/**
 * Tools with a logo. Only tools listed on the LinkedIn profile.
 * Logos: Devicon (MIT), Simple Icons (CC0) and SVG Logos by Gil Barbara (CC0).
 * Trademarks belong to their owners.
 */
export type Tool = { name: string; logo: string };

const L = (file: string) => `/logos/${file}.svg`;

/** The two rows of the scrolling band under the hero: major platforms and tools only. */
export const bandRows: Tool[][] = [
  [
    { name: "AWS", logo: L("amazonwebservices") },
    { name: "Terraform", logo: L("terraform") },
    { name: "Azure", logo: L("azure") },
    { name: "Kubernetes", logo: L("kubernetes") },
    { name: "Docker", logo: L("docker") },
    { name: "Ansible", logo: L("ansible") },
    { name: "GitHub Actions", logo: L("githubactions") },
    { name: "GitLab CI", logo: L("gitlab") },
  ],
  [
    { name: "Python", logo: L("python") },
    { name: "PowerShell", logo: L("powershell") },
    { name: "Bash", logo: L("bash") },
    { name: "Linux", logo: L("linux") },
    { name: "Windows Server", logo: L("windows11") },
    { name: "C++", logo: L("cplusplus") },
    { name: "Claude", logo: L("claude") },
    { name: "Zabbix", logo: L("zabbix-mark") },
  ],
];

/** AWS services and products: logos for the skills cards and architecture diagrams, not the band. */
const moreTools: Tool[] = [
  { name: "Claude Code", logo: L("claude-code") },
  { name: "GitHub", logo: L("github") },
  { name: "Vercel", logo: L("vercel") },
  { name: "Lambda", logo: L("aws-lambda") },
  { name: "Step Functions", logo: L("aws-step-functions") },
  { name: "EventBridge", logo: L("aws-eventbridge") },
  { name: "SNS", logo: L("aws-sns") },
  { name: "ECS Fargate", logo: L("aws-fargate") },
  { name: "EC2", logo: L("aws-ec2") },
  { name: "S3", logo: L("aws-s3") },
  { name: "Glacier", logo: L("aws-glacier") },
  { name: "IAM", logo: L("aws-iam") },
  { name: "CloudWatch", logo: L("aws-cloudwatch") },
  { name: "CloudFront", logo: L("aws-cloudfront") },
];

const logos = new Map<string, string>();
for (const t of [...bandRows.flat(), ...moreTools]) logos.set(t.name.toLowerCase(), t.logo);

// Other labels used in the skills cards and the architecture diagrams.
const aliases: Record<string, string> = {
  "s3 · glacier": "glacier",
  "s3 → glacier": "glacier",
  "zabbix server": "zabbix",
  "serveur zabbix": "zabbix",
  "zabbix agent 2": "zabbix",
  "linux hosts": "linux",
  "hôtes linux": "linux",
  "windows hosts": "windows server",
  "hôtes windows": "windows server",
};

/** Logo path for a label, if a brand logo exists. */
export function logoFor(label: string): string | undefined {
  const key = label.toLowerCase();
  return logos.get(key) ?? logos.get(aliases[key] ?? "");
}
