/**
 * Site logo. The mark is a "neural chip": a chip in the middle whose side pins
 * fan out to three network nodes on the left and three on the right.
 * It is drawn with strokes in `currentColor`, so it takes the text colour of
 * wherever it sits (blue in the navbar, light blue on the navy footer).
 *
 * The tab icon (`public/favicon.svg`) is a simplified version of the same idea,
 * because the fine traces do not survive at 16px.
 */

/** The three traces and nodes on one side of the chip. Drawn for the left side; mirrored for the right. */
function Nodes({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <g transform={mirrored ? "translate(100 0) scale(-1 1)" : undefined}>
      <path d="M33 42 H27 L14.54 29.54" />
      <circle cx="11" cy="26" r="5" />
      <path d="M33 50 H16" />
      <circle cx="11" cy="50" r="5" fill="currentColor" stroke="none" />
      <path d="M33 58 H27 L14.54 70.46" />
      <circle cx="11" cy="74" r="5" />
    </g>
  );
}

export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    // The viewBox is cropped to the drawing (it is wider than tall), so size it by height.
    <svg
      viewBox="3 18 94 64"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* chip: outer package, inner die, core */}
      <rect x="33" y="33" width="34" height="34" rx="4.5" />
      <rect x="41" y="41" width="18" height="18" rx="2" />
      <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />

      {/* pins on the top and bottom edges */}
      <path d="M42 33 V26 M50 33 V22 M58 33 V26 M42 67 V74 M50 67 V78 M58 67 V74" />

      <Nodes />
      <Nodes mirrored />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  const accent = onDark ? "text-[#9dbbff]" : "text-primary";

  return (
    <span className="flex items-center gap-3">
      <LogoMark
        className={`h-9 w-auto shrink-0 transition-transform duration-200 group-hover:scale-105 ${accent}`}
      />
      <span
        className="flex flex-col text-[13px] font-bold uppercase leading-[1.15] tracking-[0.14em] sm:text-sm"
        style={{ fontFamily: "'Space Grotesk', Inter, sans-serif" }}
      >
        <span className={onDark ? "text-white" : "text-foreground"}>Ahashan</span>
        <span className={accent}>Habib</span>
      </span>
    </span>
  );
}
