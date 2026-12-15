import { Brain, Eye, Gauge, Route, Search } from "lucide-react";
import { Reveal, Section } from "@/components/Section";

const AREAS = [
  {
    icon: <Brain size={20} />,
    title: "Large Language Models",
    body: "Editing a fact inside a trained model without retraining it, and merging models without losing what each one knows.",
    work: ["ReinKEdit"],
  },
  {
    icon: <Search size={20} />,
    title: "NLP & RAG",
    body: "Retrieval pipelines that answer from documents. Most of mine deal with Bangla, Arabic and English PDFs and scans.",
    work: ["EGAL", "Bangla PDF RAG"],
  },
  {
    icon: <Gauge size={20} />,
    title: "Efficient & Adaptive AI",
    body: "Picking a good pretrained model when compute is limited, and correcting a model's output at inference time.",
    work: ["RL-MR", "Entropy-Gated Rectification"],
  },
  {
    icon: <Route size={20} />,
    title: "Reinforcement Learning",
    body: "Using RL to rank pretrained models step by step, and to find which transformer layer to edit.",
    work: ["RL-MR", "ReinKEdit"],
  },
  {
    icon: <Eye size={20} />,
    title: "Multimodal Learning",
    body: "Object hallucination in vision-language models. Earlier work on multi-omics fusion, brain MRI and satellite images.",
    work: ["Entropy-Gated Rectification", "ADDomics", "PyroVision"],
  },
];

export function Research() {
  return (
    <Section id="research" index="02" label="Research" title="Research interests" tint>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 2xl:grid-cols-3">
        {AREAS.map((area, i) => (
          <Reveal key={area.title} delay={(i % 3) * 0.06} className="h-full">
            <div className="card card-hover relative flex h-full flex-col overflow-hidden bg-background p-6 sm:p-7">
              <span className="absolute right-5 top-3 font-display text-5xl font-semibold text-primary/[0.07]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[hsl(221_70%_36%)] to-[hsl(205_90%_52%)] text-white shadow-[0_10px_20px_-10px_hsl(221_64%_33%/0.7)]">
                {area.icon}
              </span>
              <h3 className="mt-5 text-xl text-foreground">{area.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {area.work.map((w) => (
                  <li key={w} className="chip">
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <Reveal className="h-full">
          <a
            href="#contact"
            className="band-dark flex h-full min-h-40 flex-col justify-end rounded-xl p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
          >
            <p className="font-display text-xl leading-snug">Working on something similar?</p>
            <p className="mt-1.5 text-sm opacity-80">Write to me →</p>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
