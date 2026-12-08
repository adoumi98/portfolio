import { Check, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function AiPractice({ t }: { t: Dictionary["ai"] }) {
  return (
    <Section id="ai" kicker={t.kicker} title={t.title} intro={t.intro}>
      <div className="grid gap-6 md:grid-cols-12">
        <Reveal className="rounded-xl border border-line p-6 sm:p-8 md:col-span-6 md:col-start-4 lg:col-span-5 lg:col-start-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.useTitle}</h3>
          <ul className="mt-5 space-y-3">
            {t.uses.map((u) => (
              <li key={u} className="flex gap-3 leading-relaxed text-ink-2">
                <Check className="mt-1 size-4 shrink-0 text-muted" aria-hidden="true" />
                {u}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-xl bg-deep p-6 text-on-deep sm:p-8 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-9">
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] opacity-70">
            <ShieldCheck className="size-4" aria-hidden="true" /> {t.guardTitle}
          </h3>
          <ol className="mt-5 space-y-4">
            {t.guards.map((g, i) => (
              <li key={g} className="flex gap-4 leading-snug">
                <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg tracking-tight">{g}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
