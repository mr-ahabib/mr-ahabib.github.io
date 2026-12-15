import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGooglescholar, SiOrcid, SiSemanticscholar } from "react-icons/si";
import { Reveal, Section } from "@/components/Section";
import { CITATIONS, METRICS_AS_OF, ORCID_URL, SCHOLAR_URL, SEMANTIC_SCHOLAR_URL } from "@/lib/profile";

const ME = "M. A. Habib";

type PubType = "published" | "accepted";

type Publication = {
  year: number;
  type: PubType;
  title: string;
  authors: string[];
  venue: string;
  tag: string;
  detail?: string;
  role: string;
  citations?: number;
  link: string;
  linkLabel: string;
};

// Newest first. Mirrors the Google Scholar profile.
const PUBLICATIONS: Publication[] = [
  {
    year: 2026,
    type: "published",
    title: "RL-MR: Reinforcement Learning based Budget-Aware Sequential Pretrained Model Ranking",
    authors: ["S. Mukta", ME, "M. T. Nayeem", "M. A. Islam"],
    venue:
      "Proc. 15th International Joint Conference on Natural Language Processing and 5th Conference of the Asia-Pacific Chapter of the ACL (Short Papers)",
    tag: "IJCNLP-AACL",
    detail: "pp. 540–551",
    role: "Co-author",
    link: "https://doi.org/10.18653/2026.aacl-short.36",
    linkLabel: "DOI",
  },
  {
    year: 2026,
    type: "accepted",
    title: "EGAL: Evidence-Grounded Multi-Agent Adversarial Learning at Inference Time for Research Ideation",
    authors: ["R. Alvi", ME, "M. F. A. Sayeedi"],
    venue: "Accepted at EACL. Preprint: arXiv:2612.03867",
    tag: "EACL",
    role: "Co-author",
    link: "https://arxiv.org/abs/2612.03867",
    linkLabel: "arXiv",
  },
  {
    year: 2026,
    type: "accepted",
    title: "Entropy-Gated Dynamic Rectification for Object Hallucination in Large Vision-Language Models",
    authors: ["R. Alvi", "M. A. Shuvo", ME, "M. F. A. Sayeedi"],
    venue: "Accepted at WACV. Preprint: arXiv:2611.04438",
    tag: "WACV",
    role: "Co-author",
    link: "https://arxiv.org/abs/2611.04438",
    linkLabel: "arXiv",
  },
  {
    year: 2025,
    type: "published",
    title: "A Secure Blockchain Based Brain Tumor Prediction Model Using Swin Transformers",
    authors: [ME, "M. W. Sarwar", "M. Hasan", "M. A. Mokaddis"],
    venue: "2025 16th IEEE International Conference on Industry Applications (INDUSCON)",
    tag: "IEEE INDUSCON",
    detail: "pp. 1933–1940 · Brazil",
    role: "First author",
    citations: 1,
    link: "https://doi.org/10.1109/INDUSCON66435.2025.11241940",
    linkLabel: "DOI",
  },
  {
    year: 2025,
    type: "published",
    title: "ADDomics: Enhancing Multiomics Fusion with Autoencoders and Deep Neural Networks",
    authors: [ME, "R. Alvi", "S. Sarkar", "M. A. Shuvo", "M. Hasan", "R. Azim"],
    venue: "2025 IEEE Region 10 Symposium (TENSYMP)",
    tag: "IEEE TENSYMP",
    detail: "pp. 1–8 · New Zealand",
    role: "First author",
    citations: 1,
    link: "https://doi.org/10.1109/TENSYMP63728.2025.11144973",
    linkLabel: "DOI",
  },
  {
    year: 2024,
    type: "published",
    title: "PyroVision: A Deep Learning Based Model for Wildfire Detection in Satellite Imagery",
    authors: ["S. A. Sifat", "M. Hasan", "S. B. N. Joy", ME, "R. Rahman"],
    venue:
      "2024 6th International Conference on Electrical Engineering and Information & Communication Technology (ICEEICT)",
    tag: "IEEE ICEEICT",
    detail: "pp. 705–710 · Dhaka, Bangladesh",
    role: "Co-author",
    citations: 5,
    link: "https://doi.org/10.1109/ICEEICT62016.2024.10534576",
    linkLabel: "DOI",
  },
];

const UNDER_REVIEW = [
  {
    title: "ReinKEdit: A Reinforcement Learning for Knowledge Editing in Large Language Models",
    venue: "Under review at Pattern Recognition",
    role: "First author",
  },
];

const FILTERS: { key: "all" | PubType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "accepted", label: "Accepted" },
];

function Authors({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name, i) => (
        <span key={name}>
          {name === ME ? <strong className="font-semibold text-foreground">{name}</strong> : name}
          {i < names.length - 1 ? ", " : ""}
        </span>
      ))}
    </>
  );
}

export function Publications() {
  const [filter, setFilter] = useState<"all" | PubType>("all");
  const count = (key: "all" | PubType) =>
    key === "all" ? PUBLICATIONS.length : PUBLICATIONS.filter((p) => p.type === key).length;
  const visible = PUBLICATIONS.filter((p) => filter === "all" || p.type === filter);

  return (
    <Section
      id="publications"
      index="03"
      label="Publications"
      title="Publications"
      lead={`${PUBLICATIONS.length} papers and ${CITATIONS} citations so far (Google Scholar, ${METRICS_AS_OF}).`}
      aside={
        <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
          <a href={SCHOLAR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <SiGooglescholar size={15} /> Google Scholar
          </a>
          <a href={SEMANTIC_SCHOLAR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <SiSemanticscholar size={15} /> Semantic Scholar
          </a>
          <a href={ORCID_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <SiOrcid size={15} /> ORCID
          </a>
        </div>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter publications">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              filter === f.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {f.label} <span className="ml-1 font-mono text-xs opacity-70">{count(f.key)}</span>
          </button>
        ))}
      </div>

      <ol className="space-y-4">
        {visible.map((pub) => (
          <li key={pub.title}>
            <Reveal className="card card-hover group relative grid gap-x-8 gap-y-3 overflow-hidden p-5 sm:p-7 md:grid-cols-[5.5rem_minmax(0,1fr)] xl:grid-cols-[5.5rem_minmax(0,1fr)_12rem]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[hsl(221_70%_36%)] to-[hsl(200_90%_50%)] transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex h-fit w-fit items-baseline gap-2 rounded-xl bg-primary/[0.07] px-3.5 py-2.5 transition-colors group-hover:bg-primary group-hover:text-primary-foreground md:w-full md:flex-col md:items-center md:gap-0.5 md:py-3.5">
                <span className="font-display text-2xl font-semibold leading-none text-primary group-hover:text-primary-foreground">
                  {pub.year}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground group-hover:text-primary-foreground/80">
                  {pub.type}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-xl leading-snug text-foreground xl:text-[1.375rem]">
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {pub.title}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <Authors names={pub.authors} />
                </p>
                <p className="mt-1 text-sm italic leading-relaxed text-muted-foreground">
                  {pub.venue}
                  {pub.detail && <span className="not-italic">, {pub.detail}</span>}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 md:col-start-2 xl:col-start-3 xl:flex-col xl:items-end xl:gap-2.5">
                <span className="chip border-primary/30 bg-primary/5 font-medium text-primary">{pub.tag}</span>
                <span className="chip">{pub.role}</span>
                {pub.citations !== undefined && (
                  <span className="chip">
                    Cited by {pub.citations}
                  </span>
                )}
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-0.5 text-xs"
                >
                  {pub.linkLabel} <ArrowUpRight size={13} />
                </a>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {filter === "all" && (
        <Reveal className="mt-10">
          <p className="eyebrow text-muted-foreground">Under review</p>
          <ul className="mt-4 space-y-4">
            {UNDER_REVIEW.map((paper) => (
              <li key={paper.title} className="border-l-2 border-dashed border-primary/40 pl-5">
                <h3 className="font-display text-lg leading-snug text-foreground">{paper.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {paper.venue} · {paper.role}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}
