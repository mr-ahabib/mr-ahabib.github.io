import { useId } from "react";

/**
 * Site logo: a two-tone square split on the diagonal, "A" in the upper half
 * and "H" in the lower, beside the name stacked in wide uppercase.
 */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <rect width="64" height="64" rx="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="64" height="64" fill="#1f3f8f" />
        <path d="M64 0V64H0Z" fill="#151b2b" />
      </g>
      <g fontFamily="'Space Grotesk', Inter, sans-serif" fontWeight="700" fontSize="25" fill="#fff" textAnchor="middle">
        <text x="19" y="31">A</text>
        <text x="45" y="55">H</text>
      </g>
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark
        className={`h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
          onDark ? "rounded-[8px] ring-1 ring-white/25" : ""
        }`}
      />
      <span
        className="flex flex-col text-[13px] font-bold uppercase leading-[1.15] tracking-[0.14em] sm:text-sm"
        style={{ fontFamily: "'Space Grotesk', Inter, sans-serif" }}
      >
        <span className={onDark ? "text-white" : "text-foreground"}>Ahashan</span>
        <span className={onDark ? "text-[#8fb0ff]" : "text-primary"}>Habib</span>
      </span>
    </span>
  );
}
