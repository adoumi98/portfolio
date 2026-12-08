import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { ToolIcon } from "./ToolIcon";

export function Skills({ t }: { t: Dictionary["skills"] }) {
  return (
    <Section id="skills" kicker={t.kicker} title={t.title}>
      <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {t.groups.map((g, i) => (
          <Reveal key={g.name} delay={(i % 4) * 0.04} className="bg-paper p-6">
            <dt className="flex min-h-8 items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
              <ToolIcon label={g.name} size="md" />
              {g.name}
            </dt>
            <dd className="mt-4">
              <ul className="space-y-2">
                {g.items.map((s) => (
                  <li key={s} className="flex min-h-6 items-center gap-2.5 text-ink-2">
                    <ToolIcon label={s} />
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
