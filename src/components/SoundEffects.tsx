"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { play, setSoundEnabled, soundEnabled, soundServerSnapshot, subscribeSound } from "@/lib/sound";

/** Speaker toggle for the header. */
export function SoundToggle({ labels }: { labels: { on: string; off: string } }) {
  const on = useSyncExternalStore(subscribeSound, soundEnabled, soundServerSnapshot);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? labels.off : labels.on}
      title={on ? labels.off : labels.on}
      onClick={() => setSoundEnabled(!on)}
      className="p-2 text-muted transition-colors hover:text-ink"
    >
      {on ? <Volume2 className="size-4 text-accent" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
    </button>
  );
}

/** Plays a soft tick on hover and a blip on click for every link and button (when sounds are on). */
export function SoundEffects() {
  useEffect(() => {
    let last: Element | null = null;
    const target = (e: Event) => (e.target instanceof Element ? e.target.closest("a, button") : null);
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = target(e);
      if (el && el !== last) play("hover");
      last = el;
    };
    const onClick = (e: MouseEvent) => {
      if (target(e)) play("click");
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);
  return null;
}
