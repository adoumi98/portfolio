import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, kicker, title, intro, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal className="mb-12 grid gap-4 md:mb-16 md:grid-cols-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:col-span-3 md:pt-3">{kicker}</p>
          <div className="md:col-span-9">
            <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
              {title}
            </h2>
            {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{intro}</p> : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** Renders *emphasis* segments of a string as accented italics. */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className="text-accent italic">
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}
