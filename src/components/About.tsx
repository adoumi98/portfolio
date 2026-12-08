import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <Section id="about" kicker={t.kicker} title={t.title}>
      <div className="grid gap-14 md:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed text-ink-2 md:col-span-7 md:col-start-4">
          {t.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="pt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {t.languagesLabel} — <span className="text-ink">{t.languages}</span>
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-9 md:col-start-4">
          <Reveal>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">{t.principlesTitle}</h3>
          </Reveal>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {t.principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.05} className="bg-paper p-6 sm:p-7">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 text-lg font-medium tracking-tight">{p.title}</h4>
                <p className="mt-2 leading-relaxed text-ink-2">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
