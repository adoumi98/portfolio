import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { OrgLogo } from "./OrgLogo";
import { Section } from "./Section";

export function Credentials({ t }: { t: Dictionary["credentials"] }) {
  return (
    <Section id="credentials" kicker={t.kicker} title={t.title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <Award className="size-4" aria-hidden="true" /> {t.certTitle}
          </h3>
          <ul className="space-y-3">
            {t.certs.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 0.05} className="glass flex items-start gap-5 rounded-xl p-6">
                {c.badge ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static export, image already sized
                  <img src={c.badge} alt={`${c.name} badge`} width={112} height={112} loading="lazy" decoding="async" className="size-24 shrink-0 sm:size-28" />
                ) : c.logo ? (
                  <span className="grid size-24 shrink-0 place-items-center rounded-2xl bg-white p-5 ring-1 ring-black/5 sm:size-28 sm:p-6">
                    {/* eslint-disable-next-line @next/next/no-img-element -- static asset in a static export */}
                    <img src={c.logo} alt={c.issuer} width={64} height={64} loading="lazy" decoding="async" className="size-full object-contain" />
                  </span>
                ) : null}
                <div>
                <p className="text-lg font-medium leading-snug tracking-tight">{c.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {c.issuer} · {c.date}
                </p>
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex items-center gap-1 text-sm underline decoration-line underline-offset-4 hover:decoration-accent"
                  >
                    {c.verify}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-5 rounded-xl border border-dashed border-line p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{t.inProgressLabel}</p>
            <ul className="mt-3 space-y-1.5 text-ink-2">
              {t.inProgress.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <GraduationCap className="size-4" aria-hidden="true" /> {t.eduTitle}
          </h3>
          <ol className="border-l border-line">
            {t.education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 0.05} className="relative pb-10 pl-7 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-paper bg-accent" aria-hidden="true" />
                {e.logo ? (
                  <div className="mb-3">
                    <OrgLogo src={e.logo} name={e.school} />
                  </div>
                ) : null}
                <p className="font-mono text-sm text-muted">{e.period}</p>
                <p className="mt-1 text-lg font-medium leading-snug tracking-tight">{e.degree}</p>
                <p className="text-ink-2">{e.school}</p>
                <p className="mt-3 leading-relaxed text-muted">{e.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
