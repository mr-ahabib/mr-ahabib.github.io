import { Reveal, Section } from "@/components/Section";
import { ORCID_ID, ORCID_URL } from "@/lib/profile";

export function About() {
  return (
    <Section id="about" index="01" label="About" title="About me">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] xl:gap-16 2xl:gap-24">
        <Reveal className="max-w-3xl space-y-5 text-base leading-relaxed text-foreground/85 sm:text-[17px] sm:leading-[1.75]">
          <p>
            I graduated in Computer Science and Engineering from United International
            University in 2024. My undergraduate thesis, on brain tumor prediction with Swin
            Transformers, was later published at IEEE INDUSCON with me as first author.
          </p>
          <p>
            In August 2024 I joined LUT University as a remote research assistant and started working on
            knowledge editing in LLMs. The question is simple to state: can you change one fact
            inside a trained model without retraining it or breaking everything around it? I
            used reinforcement learning to decide which layer to edit and in which direction.
            Our paper on ranking pretrained models under a compute budget, RL-MR, was published
            at IJCNLP-AACL 2026.
          </p>
          <p>
            This year two more papers with my co-authors were accepted. The WACV paper is about
            object hallucination in vision-language models. The EACL paper is a multi-agent
            method for generating research ideas. Both are on arXiv until the proceedings come
            out.
          </p>
          <p>
            My full-time job is engineering. At As-Sunnah Foundation I build LLM and RAG
            features. Before that I built an AI learning platform for 800+ medical students and
            OCR pipelines for Bangla, Arabic and English documents.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="card divide-y divide-border px-6">
            {[
              ["Now", "AI & Software Engineer, As-Sunnah Foundation"],
              ["Research", "Research Assistant, LUT University, Finland"],
              ["Degree", "B.Sc. in CSE, United International University (2024)"],
              ["Reviewing", "IEEE TENSYMP 2025"],
              ["Based in", "Dhaka, Bangladesh"],
            ].map(([term, detail]) => (
              <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                <dt className="eyebrow pt-0.5 text-muted-foreground">{term}</dt>
                <dd className="text-sm leading-relaxed text-foreground">{detail}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
              <dt className="eyebrow pt-0.5 text-muted-foreground">ORCID</dt>
              <dd className="text-sm">
                <a href={ORCID_URL} target="_blank" rel="noopener noreferrer" className="link font-mono text-[13px]">
                  {ORCID_ID}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
