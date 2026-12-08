import type { Dictionary } from "@/content";
import { logoFor } from "@/content/tools";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

function Logo({ src, size = "sm" }: { src: string; size?: "sm" | "md" }) {
  const box = size === "md" ? "size-8 p-1.5" : "size-6 p-1";
  return (
    <span className={`grid shrink-0 place-items-center rounded-md bg-white ring-1 ring-black/5 ${box}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimise */}
      <img src={src} alt="" width={20} height={20} className="size-full object-contain" loading="lazy" decoding="async" />
    </span>
  );
}

export function Skills({ t }: { t: Dictionary["skills"] }) {
  return (
    <Section id="skills" kicker={t.kicker} title={t.title}>
      <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {t.groups.map((g, i) => {
          const groupLogo = logoFor(g.name);
          return (
            <Reveal key={g.name} delay={(i % 4) * 0.04} className="bg-paper p-6">
              <dt className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                {groupLogo ? <Logo src={groupLogo} size="md" /> : null}
                {g.name}
              </dt>
              <dd className="mt-4">
                <ul className="space-y-2">
                  {g.items.map((s) => {
                    const logo = logoFor(s);
                    return (
                      <li key={s} className="flex min-h-6 items-center gap-2.5 text-ink-2">
                        {logo ? <Logo src={logo} /> : <span className="ml-2.5 mr-1.5 h-px w-2 bg-line" aria-hidden="true" />}
                        {s}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </Reveal>
          );
        })}
      </dl>
    </Section>
  );
}
