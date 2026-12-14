import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { ProfileLinks } from "@/components/ProfileLinks";
import { CITATIONS, CV_URL, INTERESTS, METRICS_AS_OF } from "@/lib/profile";

const METRICS = [
  { value: "6", label: "Peer-reviewed papers", note: "4 published · 2 accepted" },
  { value: "2", label: "First-author papers", note: "IEEE, 2025" },
  { value: String(CITATIONS), label: "Citations", note: `Google Scholar, ${METRICS_AS_OF}` },
  { value: "4", label: "Live AI products", note: "LLM · RAG · OCR" },
];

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
            <h1 className="mt-5 text-[2.75rem] leading-[1.02] text-foreground sm:text-6xl lg:text-7xl 2xl:text-[5.5rem]">
              Md. Ahashan <em className="font-medium text-primary">Habib</em>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 sm:text-xl sm:leading-relaxed 2xl:max-w-3xl 2xl:text-2xl 2xl:leading-relaxed">
              I work on large language models: editing what they know, picking the right
              pretrained model on a budget, and cutting down hallucination in vision-language
              models. By day I build LLM and RAG products at As-Sunnah Foundation.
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
                  className="rounded-full bg-primary/[0.07] px-3 py-1.5 text-[13px] font-medium text-primary"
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

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:max-w-[30rem]"
          >
            {/* offset frame */}
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-primary/30"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-primary/[0.10] via-card to-card shadow-[0_30px_60px_-30px_hsl(221_64%_33%/0.35)]">
              {!imageError ? (
                <img
                  src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                  alt="Md. Ahashan Habib holding his bound undergraduate thesis"
                  width={960}
                  height={1200}
                  className="block aspect-[4/5] w-full object-cover"
                  loading="eager"
                  decoding="async"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="grid aspect-[4/5] place-items-center font-display text-6xl text-primary/40">AH</div>
              )}
            </div>

            {/* latest paper */}
            <a
              href="https://doi.org/10.18653/2026.aacl-short.36"
              target="_blank"
              rel="noopener noreferrer"
              className="card absolute -bottom-5 -left-3 flex max-w-[15rem] items-start gap-3 p-3.5 sm:-left-6"
            >
              <span className="min-w-0">
                <span className="eyebrow block text-[10px]">Latest paper</span>
                <span className="mt-1 block font-display text-sm font-semibold leading-snug text-foreground">
                  RL-MR, IJCNLP-AACL 2026
                </span>
              </span>
              <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-primary" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Metrics band */}
      <div className="relative border-y border-border bg-card/80 backdrop-blur-sm">
        <dl className="container-wide grid grid-cols-2 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={`py-6 sm:py-8 ${i % 2 === 1 ? "border-l border-border pl-5 sm:pl-8" : ""} ${
                i >= 2 ? "border-t border-border md:border-t-0" : ""
              } ${i === 2 ? "md:border-l md:pl-8" : ""}`}
            >
              <dd className="font-display text-4xl font-semibold text-primary sm:text-5xl">{m.value}</dd>
              <dt className="mt-2 text-sm font-medium text-foreground">{m.label}</dt>
              <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{m.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
