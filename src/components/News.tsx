"use client";

import { ArrowUpRight, Cloud, Newspaper, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/content";
import news from "@/content/news.json";
import type { Locale } from "@/lib/site";
import { Section } from "./Section";

type Category = "cloud" | "tech" | "security";
type Item = { title: string; url: string; source: string; category: Category; date: string | null };
type Filter = "all" | Category;

const items = news.items as Item[];
const icons = { cloud: Cloud, tech: Newspaper, security: ShieldCheck } as const;
const SHOWN = 9;

export function News({ t, locale }: { t: Dictionary["news"]; locale: Locale }) {
  const [filter, setFilter] = useState<Filter>("all");
  // Fixed time zone so the server render and the browser agree.
  const fmt = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short", timeZone: "Europe/Paris" });
  const shown = items
    .filter((i) => filter === "all" || i.category === filter)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0, SHOWN);
  const filters: Filter[] = ["all", "cloud", "tech", "security"];

  return (
    <Section id="news" kicker={t.kicker} title={t.title} intro={t.intro}>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={t.tabsLabel} className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                filter === f ? "border-accent bg-accent-soft text-ink" : "border-line text-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {t.tabs[f]}
            </button>
          ))}
        </div>
        {news.updated ? (
          <p className="font-mono text-xs text-muted">
            {t.updated} {fmt.format(new Date(news.updated))}
          </p>
        ) : null}
      </div>

      {shown.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => {
            const Icon = icons[item.category];
            return (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex h-full flex-col rounded-xl p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="mb-3 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    <span className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-md bg-accent-soft text-accent" aria-hidden="true">
                        <Icon className="size-3.5" />
                      </span>
                      {item.source}
                    </span>
                    {item.date ? <time dateTime={item.date}>{fmt.format(new Date(item.date))}</time> : null}
                  </span>
                  <span className="flex-1 leading-snug text-ink">{item.title}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-accent">
                    {item.source}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    <span className="sr-only">({t.opens})</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-muted">{t.empty}</p>
      )}
    </Section>
  );
}
