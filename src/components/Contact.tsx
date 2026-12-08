"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/content";
import { site } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Contact({ t }: { t: Dictionary["contact"] }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context): the mailto link still works.
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="glass-accent rounded-3xl px-6 py-12 text-on-deep sm:px-12 md:py-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] opacity-60">{t.kicker}</p>
          <h2 id="contact-title" className="mt-6 font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.95] tracking-tight">
            {t.title}
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed opacity-80">{t.body}</p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-on-deep px-7 py-4 text-base font-medium text-deep transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-5" aria-hidden="true" />
            {t.emailCta}
          </a>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm opacity-80 sm:text-base">{site.email}</span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1.5 rounded-full border border-on-deep/25 px-3 py-1.5 font-mono text-xs transition-colors hover:border-on-deep"
            >
              {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
              {copied ? t.copied : t.copy}
            </button>
            <span role="status" aria-live="polite" className="sr-only">{copied ? t.copied : ""}</span>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="mt-16 border-t border-on-deep/15 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-60">{t.elsewhere}</p>
          <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-4 text-lg">
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 underline decoration-on-deep/30 underline-offset-4 hover:decoration-on-deep">
                <LinkedInIcon className="size-4" /> linkedin.com/in/aboubakr-doumi
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 underline decoration-on-deep/30 underline-offset-4 hover:decoration-on-deep">
                <GitHubIcon className="size-4" /> github.com/adoumi98
              </a>
            </li>
            <li className="opacity-80">{site.location}</li>
          </ul>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
