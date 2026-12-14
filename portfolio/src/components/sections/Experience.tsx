import { Reveal, Section } from "@/components/Section";

const EXPERIENCES = [
  {
    role: "AI & Software Engineer",
    org: "As-Sunnah Foundation",
    date: "May 2026 – Present",
    location: "Dhaka, Bangladesh",
    kind: "Industry",
    bullets: [
      "Building AI-powered products and internal tools, from LLM/RAG features to full-stack web applications.",
      "Developing, deploying, and maintaining machine learning models integrated into production systems.",
      "Owning backend services and APIs that power the organisation's software platforms.",
    ],
  },
  {
    role: "AI Project Co-ordinator",
    org: "Qanun Limited (Contractual)",
    date: "Feb 2026 – Apr 2026",
    location: "Dhaka, Bangladesh",
    kind: "Industry",
    bullets: [
      "Managed AI-based legal tech projects, including enterprise knowledge base, OCR, legal research, and contract systems.",
      "Coordinated teams and ensured smooth project execution and delivery.",
      "Monitored AI performance, quality, and compliance with legal standards.",
    ],
  },
  {
    role: "AI/ML Engineer",
    org: "Ethics Advance Innovation Hub Ltd.",
    date: "Feb 2025 – Jan 2026",
    location: "Dhaka, Bangladesh",
    kind: "Industry",
    bullets: [
      "Applied domain-adapted LLMs with prompt engineering, document chunking, vector DBs, and RAG for a medical LMS.",
      "Ensured responsible AI practices, including fairness and bias mitigation.",
      "Deployed LLM-powered solutions into production, integrating them with web-based LMS applications for real-time use.",
    ],
  },
  {
    role: "Research Assistant",
    org: "LUT University, Finland (Remote)",
    date: "Aug 2024 – Jan 2025",
    location: "Dhaka, Bangladesh",
    kind: "Research",
    bullets: [
      "Implemented and evaluated memory editing techniques to inject or update factual knowledge in LLMs.",
      "Worked on techniques to merge multiple LLMs while preserving and integrating distinct factual knowledge.",
      "Explored reinforcement learning (RL)-based strategies to learn optimal edit locations and directions in transformer architectures.",
    ],
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      label="Experience"
      title="Experience"
      lead="One research post and three industry jobs so far."
      tint
    >
      <ol className="relative ml-1.5 border-l border-border">
        {EXPERIENCES.map((exp) => (
          <li key={exp.role + exp.org} className="last:[&>div]:pb-0">
            <Reveal className="relative grid gap-x-10 gap-y-4 pb-10 pl-7 sm:pl-10 xl:grid-cols-[minmax(250px,0.8fr)_minmax(0,2fr)]">
              <span
                aria-hidden="true"
                className={`absolute -left-[6.5px] top-2 h-3 w-3 rounded-full border-2 border-primary ${
                  exp.date.includes("Present") ? "bg-primary" : "bg-card"
                }`}
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl text-foreground">{exp.role}</h3>
                  <span
                    className={`chip ${
                      exp.kind === "Research" ? "border-primary/30 bg-primary/5 font-medium text-primary" : ""
                    }`}
                  >
                    {exp.kind}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-primary">{exp.org}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {exp.date} · {exp.location}
                </p>
              </div>
              <ul className="space-y-2.5">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
                    <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
