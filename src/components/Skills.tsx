import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills({ t }: { t: Dictionary["skills"] }) {
  return (
    <Section id="skills" kicker={t.kicker} title={t.title}>
      <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {t.groups.map((g, i) => (
          <Reveal key={g.name} delay={(i % 4) * 0.04} className="bg-paper p-6">
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{g.name}</dt>
            <dd className="mt-4">
              <ul className="space-y-1.5">
                {g.items.map((s) => (
                  <li key={s} className="text-ink-2">{s}</li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
