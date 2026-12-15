import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, MapPin } from "lucide-react";
import { ProfileLinks } from "@/components/ProfileLinks";
import { CITATIONS, CV_URL, INTERESTS, METRICS_AS_OF } from "@/lib/profile";

const METRICS = [
  { value: 6, label: "Peer-reviewed papers", note: "4 published · 2 accepted" },
  { value: 2, label: "First-author papers", note: "IEEE, 2025" },
  { value: CITATIONS, label: "Citations", note: `Google Scholar, ${METRICS_AS_OF}` },
  { value: 4, label: "Live AI products", note: "LLM · RAG · OCR" },
];

const VENUES = ["IJCNLP-AACL", "EACL", "WACV", "IEEE INDUSCON", "IEEE TENSYMP", "IEEE ICEEICT"];

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-wide relative">
        <div className="grid items-center gap-12 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(280px,30vw)] lg:gap-14 lg:pb-16 xl:grid-cols-[minmax(0,1fr)_minmax(320px,27vw)] xl:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="eyebrow inline-flex items-center gap-3">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              AI Researcher &amp; Engineer
            </p>
            <h1 className="mt-5 text-[2.9rem] leading-[1] text-foreground sm:text-6xl lg:text-7xl xl:text-[5.25rem] 2xl:text-[6.25rem]">
              Md. Ahashan <em className="text-gradient font-medium">Habib</em>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 sm:text-xl sm:leading-relaxed 2xl:max-w-3xl 2xl:text-2xl 2xl:leading-relaxed">
              I work on large language models: <span className="marker">editing what they know</span>,
              picking the right pretrained model on a budget, and{" "}
              <span className="marker">cutting down hallucination</span> in vision-language models.
              By day I build LLM and RAG products at As-Sunnah Foundation.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span>
                AI Engineer, <span className="font-medium text-foreground">As-Sunnah Foundation</span>
              </span>
              <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
              <span>
                Research Assistant, <span className="font-medium text-foreground">LUT University</span>
              </span>
              <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> Dhaka, Bangladesh
              </span>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Research interests">
              {INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-primary/15 bg-card/70 px-3 py-1.5 text-[13px] font-medium text-primary backdrop-blur-sm"
                >
                  {interest}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Download size={16} /> Download CV
              </a>
              <a href="#publications" className="btn btn-outline">
                Publications
              </a>
              <a href="#contact" className="btn btn-outline">
                <Mail size={16} /> Contact
              </a>
            </div>

            <ProfileLinks className="mt-8 border-t border-border pt-6" />
          </motion.div>

          {/* Portrait: a plain framed photo with a one-line caption. The user picked this over
              tilted, round, arch and full-height treatments, so keep it calm: no tilt, nothing floating. */}
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:max-w-[27rem]"
          >
            {!imageError ? (
              <img
                src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                alt="Md. Ahashan Habib holding his bound undergraduate thesis"
                width={960}
                height={1200}
                className="block aspect-[4/5] w-full rounded-2xl border border-border object-cover shadow-[0_26px_50px_-30px_hsl(222_60%_20%/0.5)]"
                loading="eager"
                decoding="async"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="grid aspect-[4/5] place-items-center rounded-2xl border border-border bg-card font-display text-6xl text-primary/40">
                AH
              </div>
            )}
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span>With my undergraduate thesis</span>
              <span>Dhaka</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Metrics band */}
      <div className="band-dark relative">
        <dl className="container-wide grid grid-cols-2 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={`py-8 sm:py-10 ${i % 2 === 1 ? "border-l border-border pl-5 sm:pl-8" : ""} ${
                i >= 2 ? "border-t border-border md:border-t-0" : ""
              } ${i === 2 ? "md:border-l md:pl-8" : ""}`}
            >
              <dd className="font-display text-5xl font-semibold text-foreground sm:text-6xl">
                {m.value}
              </dd>
              <dt className="mt-3 text-sm font-medium text-foreground">{m.label}</dt>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">{m.note}</p>
            </div>
          ))}
        </dl>
      </div>

      {/* Venues strip */}
      <div className="relative border-b border-border bg-card">
        <div className="container-wide flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
          <span className="eyebrow text-muted-foreground">Published &amp; accepted at</span>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {VENUES.map((venue) => (
              <li key={venue} className="font-display text-base font-semibold text-foreground/70 sm:text-lg">
                {venue}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
