import { tools, type Tool } from "@/content/tools";

function Tile({ tool }: { tool: Tool }) {
  return (
    <li className="flex shrink-0 items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3">
      <span className="grid size-10 place-items-center rounded-lg bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/5">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimise */}
        <img src={tool.logo} alt="" width={24} height={24} className="size-6 object-contain" loading="lazy" decoding="async" />
      </span>
      <span className="whitespace-nowrap text-sm font-medium text-ink">{tool.name}</span>
    </li>
  );
}

/**
 * Two rows of tool logos scrolling in opposite directions. The rows pause on hover;
 * with reduced motion they become a static, wrapping list. The duplicated half of each
 * row is hidden from assistive technology.
 */
export function ToolBand({ label }: { label: string }) {
  const half = Math.ceil(tools.length / 2);
  const rows = [tools.slice(0, half), tools.slice(half)];

  return (
    <section aria-label={label} className="tool-band border-t border-line py-10 md:py-14">
      <p className="mx-auto mb-7 max-w-6xl px-5 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:px-8">{label}</p>
      <div className="space-y-3">
        {rows.map((row, r) => (
          <div key={r} className="marquee-mask overflow-hidden">
            <div className={`marquee-track flex w-max gap-3 ${r === 1 ? "marquee-reverse" : ""}`}>
              <ul className="flex gap-3">
                {row.map((t) => (
                  <Tile key={t.name} tool={t} />
                ))}
              </ul>
              <ul className="marquee-dup flex gap-3" aria-hidden="true">
                {row.map((t) => (
                  <Tile key={t.name} tool={t} />
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
