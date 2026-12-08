import { ArrowDown, ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import type { Dictionary } from "@/content";
import { site } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Emphasis } from "./Section";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <span className="status-dot inline-block size-2 rounded-full bg-accent" aria-hidden="true" />
              {t.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 id="hero-title" className="mt-6 font-display text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.92] tracking-tight">
              {site.name.split(" ")[0]}{" "}
              <br />
              <span className="italic">{site.name.split(" ")[1]}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-10 max-w-2xl text-2xl leading-snug tracking-tight text-ink sm:text-[1.75rem]">
              <Emphasis text={t.statement} />
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">{t.sub}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
              >
                {t.ctaPrimary}
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
              >
                {t.ctaSecondary}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 text-muted transition-colors hover:text-ink">
                <LinkedInIcon className="size-5" />
              </a>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 text-muted transition-colors hover:text-ink">
                <GitHubIcon className="size-5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="self-end lg:col-span-4">
          <dl className="glass rounded-xl font-mono text-[13px]">
            <div className="flex items-center gap-2.5 border-b border-line px-5 py-3.5 text-accent">
              <span className="status-dot inline-block size-1.5 rounded-full bg-accent" aria-hidden="true" />
              <dt className="sr-only">Status</dt>
              <dd>{t.status}</dd>
            </div>
            {t.spec.map((row) => (
              <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line px-5 py-3.5 last:border-b-0">
                <dt className="text-muted">{row.label}</dt>
                <dd className="flex items-center gap-2.5 text-ink">
                  {row.icon === "cert" ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, image already sized
                    <img src="/badges/aws-saa.png" alt="" width={32} height={32} className="size-8 shrink-0" />
                  ) : (
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent" aria-hidden="true">
                      {row.icon === "role" ? <BriefcaseBusiness className="size-4" /> : row.icon === "study" ? <GraduationCap className="size-4" /> : <MapPin className="size-4" />}
                    </span>
                  )}
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
