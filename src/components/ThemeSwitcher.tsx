"use client";

import { Palette } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/content";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/theme";

export const themes = ["ink", "navy", "violet"] as const;
type Theme = (typeof themes)[number];

const swatch: Record<Theme, string> = {
  ink: "#15171a",
  navy: "#14213d",
  violet: "#2a1638",
};


function readTheme(): Theme {
  const t = document.documentElement.getAttribute("data-theme");
  return t === "navy" || t === "violet" ? t : "ink";
}

const listeners = new Set<() => void>();

function applyTheme(next: Theme) {
  const root = document.documentElement;
  if (next === "ink") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage unavailable: the theme still applies for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Floating control to compare the colour themes; the choice is remembered on this browser. */
export function ThemeSwitcher({ t }: { t: Dictionary["theme"] }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "ink" as Theme);

  return (
    <aside
      aria-label={t.label}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border border-line bg-paper/95 p-1.5 shadow-lg backdrop-blur-md"
    >
      <Palette className="mx-1.5 size-4 text-muted" aria-hidden="true" />
      {themes.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={theme === name}
          onClick={() => applyTheme(name)}
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            theme === name ? "bg-deep text-on-deep" : "text-ink-2 hover:bg-paper-2"
          }`}
        >
          <span className="size-3 rounded-full ring-1 ring-white/40" style={{ background: swatch[name] }} aria-hidden="true" />
          {t.options[name]}
        </button>
      ))}
    </aside>
  );
}
