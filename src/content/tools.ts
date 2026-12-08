/**
 * Tools shown with their logo. Only tools listed on the LinkedIn profile.
 * Logos: Devicon (MIT) and Simple Icons (CC0) for Claude and Linux; trademarks belong to their owners.
 */
export type Tool = { name: string; logo: string };

export const tools: Tool[] = [
  { name: "AWS", logo: "/logos/amazonwebservices.svg" },
  { name: "Terraform", logo: "/logos/terraform.svg" },
  { name: "Azure", logo: "/logos/azure.svg" },
  { name: "Kubernetes", logo: "/logos/kubernetes.svg" },
  { name: "Docker", logo: "/logos/docker.svg" },
  { name: "Ansible", logo: "/logos/ansible.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "PowerShell", logo: "/logos/powershell.svg" },
  { name: "GitHub Actions", logo: "/logos/githubactions.svg" },
  { name: "GitLab CI", logo: "/logos/gitlab.svg" },
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "Linux", logo: "/logos/linux.svg" },
  { name: "Bash", logo: "/logos/bash.svg" },
  { name: "Windows Server", logo: "/logos/windows11.svg" },
  { name: "C++", logo: "/logos/cplusplus.svg" },
];

const byName = new Map(tools.map((t) => [t.name.toLowerCase(), t.logo]));
byName.set("claude code", "/logos/claude.svg");

/** Logo for a skill or group label, if one exists. */
export function logoFor(label: string): string | undefined {
  return byName.get(label.toLowerCase());
}
