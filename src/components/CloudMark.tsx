import { useId } from "react";

const CLOUD = "M13 30h22.5a8.5 8.5 0 0 0 1.6-16.85A12 12 0 0 0 14.2 10.4 9.8 9.8 0 0 0 13 30Z";

// Site mark: a frosted-glass cloud carrying a small infrastructure route.
// It floats gently, a light reflection sweeps across it and a signal travels along the route.
// All motion lives in globals.css (.cloud-*) and stops under prefers-reduced-motion.
export function CloudMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="2 2 44 30" className={`cloud-mark overflow-visible ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#d0abdf" stopOpacity=".35" />
          <stop offset="1" stopColor="#6b3f7a" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#c9a3d8" stopOpacity=".7" />
          <stop offset="1" stopColor="#c9a3d8" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <path d={CLOUD} />
        </clipPath>
      </defs>

      <ellipse className="cloud-glow" cx="25" cy="22" rx="22" ry="13" fill={`url(#${id}-glow)`} />

      <g className="cloud-float">
        <path d={CLOUD} fill={`url(#${id}-glass)`} />
        <g clipPath={`url(#${id}-clip)`}>
          <rect className="cloud-shine" x="-14" y="0" width="10" height="36" fill={`url(#${id}-shine)`} transform="skewX(-20)" />
        </g>
        <path d={CLOUD} fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeOpacity=".9" />
        <path d="M15.2 12.6a10 10 0 0 1 17.6 1.9" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M17 24h5l3-5h6" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="cloud-node" cx="16" cy="24" r="2" fill="var(--ink)" />
        <circle className="cloud-node cloud-node-b" cx="32.5" cy="19" r="2" fill="var(--ink)" />
        <circle className="cloud-signal" r="1.3" fill="#fff" />
      </g>
    </svg>
  );
}
