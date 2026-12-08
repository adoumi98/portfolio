/** Organisation logo on a white plate, so every logo stays legible on the navy background. */
export function OrgLogo({ src, name, size = "md" }: { src: string; name: string; size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-9 w-20 p-1.5" : "h-16 w-32 p-2";
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg bg-white ring-1 ring-black/5 ${box}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static asset in a static export */}
      <img src={src} alt={name} width={112} height={48} loading="lazy" decoding="async" className="size-full object-contain" />
    </span>
  );
}
