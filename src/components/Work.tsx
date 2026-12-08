import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/content";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Work({ t }: { t: Dictionary["work"] }) {
  return (
    <Section id="work" kicker={t.kicker} title={t.title} intro={t.intro}>
      <div className="space-y-6">
        {t.items.map((item, idx) => (
          <Reveal as="article" key={item.id} aria-labelledby={`case-${item.id}`} className="rounded-xl border border-line bg-paper-2/50 p-6 sm:p-8 md:p-10">
            <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  <span className="text-accent">{String(idx + 1).padStart(2, "0")}</span> · {item.tag}
                </p>
                <h3 id={`case-${item.id}`} className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.context}</p>
              </div>
              {item.outcome.value ? (
                <p className="shrink-0 font-display text-6xl leading-none text-accent sm:text-7xl" aria-hidden="true">
                  {item.outcome.value}
                </p>
              ) : null}
            </header>

            <div className="mt-8 grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.labels.problem}</h4>
                <p className="mt-2 leading-relaxed text-ink-2">{item.problem}</p>
                <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.labels.outcome}</h4>
                <p className="mt-2 text-lg font-medium leading-snug tracking-tight">
                  {item.outcome.value ? <span className="text-accent">{item.outcome.value} </span> : null}
                  {item.outcome.label}
                </p>
              </div>
              <div className="md:col-span-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.labels.contribution}</h4>
                <ul className="mt-2 space-y-2.5">
                  {item.contribution.map((c) => (
                    <li key={c} className="relative pl-5 leading-relaxed text-ink-2">
                      <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">{t.labels.architecture}</h4>
              <ArchitectureFlow nodes={item.diagram} label={`${t.labels.architecture}: ${item.diagram.map((n) => n.label).join(" → ")}`} />
            </div>

            <footer className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap gap-2" aria-label={t.labels.stack}>
                {item.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink-2">
                    {s}
                  </li>
                ))}
              </ul>
              {item.link ? (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-line underline-offset-4 hover:decoration-accent"
                >
                  {item.link.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              ) : null}
            </footer>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-muted">{t.note}</p>
    </Section>
  );
}
