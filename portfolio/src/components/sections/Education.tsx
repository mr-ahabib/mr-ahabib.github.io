import { Reveal, Section } from "@/components/Section";

const EDUCATION = [
  {
    period: "Jan 2020 – Dec 2024",
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "United International University",
    location: "Dhaka, Bangladesh",
    grade: "CGPA 3.62 / 4.00",
    thesis: "A Secure Blockchain Based Brain Tumor Prediction By Using Swin Transformer",
    coursework: ["Machine Learning", "Deep Learning", "NLP", "Data Structures", "Algorithms", "Database Systems"],
  },
  {
    period: "Jul 2017 – Apr 2019",
    degree: "Higher Secondary Certificate, Science",
    institution: "Govt. Azizul Haque College",
    location: "Bogra, Bangladesh",
    grade: "GPA 4.83 / 5.00",
  },
  {
    period: "2015 – 2017",
    degree: "Secondary School Certificate, Science",
    institution: "BIAM Model School and College",
    location: "Bogra, Bangladesh",
    grade: "GPA 5.00 / 5.00",
  },
];

export function Education() {
  return (
    <Section id="education" index="06" label="Education" title="Education" tint>
      <ol className="space-y-4">
        {EDUCATION.map((edu) => (
          <li key={edu.degree}>
            <Reveal className="card grid gap-x-10 gap-y-3 bg-background p-6 sm:p-7 md:grid-cols-[10rem_minmax(0,1fr)_auto]">
              <p className="pt-1 font-mono text-xs text-muted-foreground">{edu.period}</p>
              <div className="min-w-0">
                <h3 className="text-xl text-foreground">{edu.degree}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  <span className="font-medium text-primary">{edu.institution}</span> · {edu.location}
                </p>
                {edu.thesis && (
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/80">
                    <span className="eyebrow mr-2 text-muted-foreground">Thesis</span>
                    <em>{edu.thesis}</em>. Published at IEEE INDUSCON 2025.
                  </p>
                )}
                {edu.coursework && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Relevant coursework">
                    {edu.coursework.map((course) => (
                      <li key={course} className="chip">
                        {course}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="h-fit w-fit rounded-full bg-primary/[0.08] px-3 py-1 text-sm font-semibold text-primary">{edu.grade}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
