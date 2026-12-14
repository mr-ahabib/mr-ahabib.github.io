import { Award, ClipboardCheck, Medal, Trophy } from "lucide-react";
import { Reveal, Section } from "@/components/Section";

const HONOURS = [
  {
    year: "2025",
    title: "Reviewer, IEEE TENSYMP",
    org: "IEEE Region 10 Symposium",
    desc: "Peer reviewer for AI and machine learning research papers.",
    kind: "Academic service",
    icon: <ClipboardCheck size={20} />,
  },
  {
    year: "2024",
    title: "Champion, Kaggle Competition",
    org: "United International University",
    desc: "First place in the university-level Kaggle machine learning competition.",
    kind: "Award",
    icon: <Trophy size={20} />,
  },
  {
    year: "2024",
    title: "Champion, Software Lab, CSE Project Show Fall '24",
    org: "United International University",
    desc: "First place at the CSE Project Show, Software Lab category.",
    kind: "Award",
    icon: <Medal size={20} />,
  },
  {
    year: "2012",
    title: "Bangladesh Scouts Award",
    org: "Bangladesh Scouts",
    desc: "National award for excellence in scouting, presented on behalf of the Prime Minister.",
    kind: "Award",
    icon: <Award size={20} />,
  },
];

export function Honours() {
  return (
    <Section id="honours" index="08" label="Honours" title="Awards & service" tint>
      <ol className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {HONOURS.map((item) => (
          <li key={item.title}>
            <Reveal className="card card-hover grid h-full grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 bg-background p-6">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/[0.08] text-primary">{item.icon}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg leading-snug text-foreground">{item.title}</h3>
                  <span className="chip">{item.kind}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {item.org} · <span className="font-mono text-xs">{item.year}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
