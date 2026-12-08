import {
  Bot,
  Database,
  Fingerprint,
  Globe,
  KeyRound,
  ListChecks,
  Lock,
  type LucideIcon,
  MessageSquareCode,
  PiggyBank,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  ShieldEllipsis,
  Terminal,
  TriangleAlert,
  Workflow,
  Wrench,
} from "lucide-react";
import { logoFor } from "@/content/tools";

/** Concepts without a brand logo get a neutral icon (EN and FR labels). */
const generic: Record<string, LucideIcon> = {
  aks: ShieldEllipsis,
  sentinel: ShieldAlert,
  "iam · rbac": KeyRound,
  mfa: Fingerprint,
  sql: Database,
  "least privilege": Lock,
  "moindre privilège": Lock,
  "security audit": ShieldCheck,
  "audit de sécurité": ShieldCheck,
  "risk analysis": TriangleAlert,
  "analyse de risques": TriangleAlert,
  finops: PiggyBank,
  "ai agents": Bot,
  "agents ia": Bot,
  "prompt engineering": MessageSquareCode,
  "ai automation": Workflow,
  "automatisation ia": Workflow,
  "ai security": ShieldCheck,
  "sécurité de l’ia": ShieldCheck,
  scripts: Terminal,
  inventory: ListChecks,
  inventaire: ListChecks,
  assessment: ScanSearch,
  évaluation: ScanSearch,
  "risk ranking": TriangleAlert,
  priorisation: TriangleAlert,
  remediation: Wrench,
  remédiation: Wrench,
  visitor: Globe,
  visiteur: Globe,
};

const sizes = {
  sm: "size-6 p-1",
  md: "size-8 p-1.5",
  lg: "size-10 p-2",
};

/** Square tile with the tool's logo (or a neutral icon). Decorative: the label is always shown next to it. */
export function ToolIcon({ label, size = "sm" }: { label: string; size?: keyof typeof sizes }) {
  const logo = logoFor(label);
  const Icon = logo ? undefined : generic[label.toLowerCase()];
  if (!logo && !Icon) return null;

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-md bg-white ring-1 ring-black/5 ${sizes[size]}`}>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimise
        <img src={logo} alt="" width={24} height={24} className="size-full object-contain" loading="lazy" decoding="async" />
      ) : Icon ? (
        <Icon className="size-full text-[#3c4046]" strokeWidth={1.75} />
      ) : null}
    </span>
  );
}
