"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/site";
import { site } from "@/lib/site";
import { CloudMark } from "./CloudMark";
import { FlagFR, FlagUK } from "./Flags";
import { ScrollProgress, ScrollTilt } from "./ScrollFx";
import { SoundToggle } from "./SoundEffects";
import { GitHubIcon, LinkedInIcon } from "./icons";

type Props = { t: Dictionary["nav"]; sound: Dictionary["sound"]; locale: Locale };

const RESTORE_KEY = "portfolio-scroll-restore";
const HEADER = 64; // sticky header height in px

export function Header({ t, sound, locale }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  const items = [
    { id: "about", label: t.about },
    { id: "work", label: t.work },
    { id: "experience", label: t.experience },
    { id: "skills", label: t.skills },
    { id: "credentials", label: t.credentials },
    { id: "news", label: t.news },
    { id: "contact", label: t.contact },
  ];
  const other: Locale = locale === "en" ? "fr" : "en";

  // Restore the reading position saved by the language switch.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(RESTORE_KEY);
      if (!saved) return;
      sessionStorage.removeItem(RESTORE_KEY);
      const { id, ratio, y } = JSON.parse(saved) as { id: string; ratio: number; y: number };
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      const restore = () => {
        const el = id ? document.getElementById(id) : null;
        if (!el) return window.scrollTo({ top: y, behavior: "instant" });
        const box = el.getBoundingClientRect();
        window.scrollTo({ top: box.top + window.scrollY + ratio * box.height - HEADER, behavior: "instant" });
      };
      // Fonts and images change the layout after first paint: restore again once they are in.
      restore();
      document.fonts?.ready.then(() => requestAnimationFrame(restore));
      if (document.readyState === "complete") requestAnimationFrame(restore);
      else window.addEventListener("load", () => requestAnimationFrame(restore), { once: true });
    } catch {
      // Ignore malformed or unavailable storage.
    }
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = ["about", "work", "ai", "experience", "skills", "credentials", "news", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "ai" ? "work" : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Mobile menu: Escape closes it, page does not scroll behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keep the reader exactly where they are when changing language: remember the section
  // at the top of the screen and how far into it they had scrolled, then restore it on the other page.
  const switchLocale = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const anchors = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    // Texts differ in length between languages, so keep a relative position inside the section.
    const current = anchors.filter((el) => el.getBoundingClientRect().top <= HEADER).pop();
    const box = current?.getBoundingClientRect();
    try {
      sessionStorage.setItem(
        RESTORE_KEY,
        JSON.stringify({ id: current?.id ?? "", ratio: box ? (HEADER - box.top) / box.height : 0, y: window.scrollY }),
      );
    } catch {
      // Storage unavailable: the other page simply opens at the top.
    }
    // Each locale has its own root layout, so a full page load is required here.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `/${other}/`;
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-paper transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_6px_20px_-12px_rgb(0_0_0/0.25)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href={`/${locale}/#top`} className="group flex items-baseline gap-2">
          <span className="flex items-center gap-1.5 self-center" aria-hidden="true">
            <ScrollTilt>
              <CloudMark className="h-7 w-10" />
            </ScrollTilt>
            <span className="font-display text-2xl italic leading-none">ad</span>
          </span>
          <span className="sr-only sm:hidden">{site.name}</span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.16em] text-muted sm:inline">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative py-1 transition-colors hover:text-ink ${
                    active === item.id ? "text-ink" : "text-muted"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                      active === item.id ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <SoundToggle labels={sound} />
          <a
            href={`/${other}/`}
            hrefLang={other}
            lang={other}
            onClick={switchLocale}
            title={t.switchLabel}
            className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs tracking-widest text-ink-2 transition-colors hover:border-ink/40 hover:text-ink"
          >
            {other === "fr" ? <FlagFR className="h-3 w-[18px] rounded-[2px] ring-1 ring-black/10" /> : <FlagUK className="h-3 w-[24px] rounded-[2px] ring-1 ring-black/10" />}
            {t.switchTo}
            <span className="sr-only"> — {t.switchLabel}</span>
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden p-2 text-muted transition-colors hover:text-ink sm:block"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden p-2 text-muted transition-colors hover:text-ink sm:block"
          >
            <GitHubIcon className="size-4" />
          </a>
          <button
            type="button"
            className="-mr-2 p-2 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <ScrollProgress />

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-5 pb-10 pt-6 lg:hidden"
      >
        <ul className="flex flex-col">
          {items.map((item, i) => (
            <li key={item.id} className="border-b border-line">
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 font-display text-3xl"
              >
                {item.label}
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex gap-5 text-muted">
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm">
            <LinkedInIcon className="size-4" /> LinkedIn
          </a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm">
            <GitHubIcon className="size-4" /> GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
