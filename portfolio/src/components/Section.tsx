import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Gentle fade-up used for content blocks as they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Standard page section: a full-width band with a sticky label column on the
 * left (number, title, short lead) and the content filling the rest.
 */
export function Section({
  id,
  index,
  label,
  title,
  lead,
  aside,
  tint = false,
  dark = false,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
  /** Sits on a white band instead of the paper background, for rhythm. */
  tint?: boolean;
  /** Navy band (tokens are re-pointed, so content needs no changes). */
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative border-t border-border py-14 sm:py-20 lg:py-28 ${dark ? "band-dark" : tint ? "bg-card" : ""}`}
    >
      <div className="container-wide grid gap-10 lg:grid-cols-[minmax(210px,280px)_minmax(0,1fr)] lg:gap-12 xl:gap-20 2xl:gap-24">
        <header className="relative lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow relative flex items-center gap-3">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            <span>
              <span className="text-muted-foreground">{index}</span> {label}
            </span>
          </p>
          <h2 className="relative mt-4 text-3xl leading-[1.1] text-foreground sm:text-4xl xl:text-[2.75rem]">{title}</h2>
          {lead && <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{lead}</p>}
          {aside && <div className="relative mt-6">{aside}</div>}
          <span className="ghost-num mt-10 hidden lg:block" aria-hidden="true">
            {index}
          </span>
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
