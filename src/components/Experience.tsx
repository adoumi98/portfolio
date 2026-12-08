import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { OrgLogo } from "./OrgLogo";
import { Section } from "./Section";

export function Experience({ t }: { t: Dictionary["experience"] }) {
  return (
    <Section id="experience" kicker={t.kicker} title={t.title}>
      <ol className="space-y-0">
        {t.roles.map((role, i) => (
          <Reveal as="li" key={role.title} delay={i * 0.05} className="grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-12">
            <div className="md:col-span-3">
              {role.logo ? (
                <div className="mb-4">
                  <OrgLogo src={role.logo} name={role.company} />
                </div>
              ) : null}
              <p className="font-mono text-sm text-ink">{role.period}</p>
              <p className="mt-1 text-sm text-muted">{role.place}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-2xl font-medium tracking-tight">
                {role.title} <span className="text-muted">· {role.company}</span>
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-accent">{role.type}</p>
              <p className="mt-4 text-lg text-ink-2">{role.summary}</p>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 lg:grid-cols-2">
                {role.highlights.map((h) => (
                  <li key={h} className="relative pl-5 leading-relaxed text-ink-2">
                    <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-xs leading-relaxed text-muted">{role.stack.join("  /  ")}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
