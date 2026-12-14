import { Github, Linkedin } from "lucide-react";
import { SiGooglescholar, SiOrcid, SiSemanticscholar } from "react-icons/si";
import { GITHUB_URL, LINKEDIN_URL, ORCID_URL, SCHOLAR_URL, SEMANTIC_SCHOLAR_URL } from "@/lib/profile";

/** Every academic / professional profile, in one place. */
export const PROFILES = [
  { label: "Google Scholar", href: SCHOLAR_URL, icon: <SiGooglescholar size={16} /> },
  { label: "Semantic Scholar", href: SEMANTIC_SCHOLAR_URL, icon: <SiSemanticscholar size={16} /> },
  { label: "ORCID", href: ORCID_URL, icon: <SiOrcid size={16} /> },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: <Linkedin size={16} /> },
  { label: "GitHub", href: GITHUB_URL, icon: <Github size={16} /> },
];

/** Row of profile links. `compact` shows icons only (footer). */
export function ProfileLinks({
  compact = false,
  dark = false,
  className = "",
}: {
  compact?: boolean;
  /** For use on the dark footer. */
  dark?: boolean;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {PROFILES.map((p) => (
        <li key={p.label}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={p.label}
            title={p.label}
            className={
              dark
                ? "grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/70 transition-colors hover:border-white/60 hover:text-white"
                : compact
                ? "grid h-9 w-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                : "inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground/80 transition-colors hover:border-primary hover:text-primary"
            }
          >
            {p.icon}
            {!compact && <span>{p.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
