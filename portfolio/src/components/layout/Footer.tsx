import { ArrowUp, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ProfileLinks } from "@/components/ProfileLinks";
import { EMAIL, METRICS_AS_OF } from "@/lib/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[hsl(222_47%_10%)] text-white">
      <div className="container-wide flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo onDark />
          <p className="mt-3 text-sm text-white/60">AI Researcher &amp; Engineer · Dhaka, Bangladesh</p>
          <a href={`mailto:${EMAIL}`} className="mt-3 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <Mail size={14} /> {EMAIL}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ProfileLinks compact dark />
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="grid h-9 w-9 place-items-center rounded-lg bg-white text-[hsl(222_45%_11%)] transition-opacity hover:opacity-90"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-wide py-4 text-xs text-white/50">
          © {year} Md. Ahashan Habib. Citation counts from Google Scholar, {METRICS_AS_OF}.
        </p>
      </div>
    </footer>
  );
}
