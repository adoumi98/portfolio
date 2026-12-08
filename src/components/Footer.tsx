import type { Dictionary } from "@/content";
import { site } from "@/lib/site";

export function Footer({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-paper/15 px-5 py-8 font-mono text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <div className="flex gap-6">
          <a href="#top" className="hover:underline">{t.top} ↑</a>
        </div>
      </div>
    </footer>
  );
}
