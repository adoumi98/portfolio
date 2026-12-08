import { useId } from "react";

// Site mark: a cloud carrying a small infrastructure path (two nodes joined by a route).
export function CloudMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="3 3 42 28" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecd7f3" />
          <stop offset="1" stopColor="#9a68b0" />
        </linearGradient>
      </defs>
      <path d="M13 30h22.5a8.5 8.5 0 0 0 1.6-16.85A12 12 0 0 0 14.2 10.4 9.8 9.8 0 0 0 13 30Z" fill={`url(#${id})`} />
      <path d="M15.2 12.6a10 10 0 0 1 17.6 1.9" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M17 24h5l3-5h6" fill="none" stroke="#14213d" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="24" r="2" fill="#14213d" />
      <circle cx="32.5" cy="19" r="2" fill="#14213d" />
    </svg>
  );
}
