import { Reveal, Section } from "@/components/Section";

const CATEGORIES = [
  {
    title: "AI / ML",
    skills: ["LLMs", "NLP", "Deep Learning", "RAG", "PyTorch", "TensorFlow", "Transformers", "Hugging Face", "LangChain", "Scikit-learn"],
  },
  {
    title: "Specialised",
    skills: ["Knowledge Editing", "Reinforcement Learning", "OCR", "Computer Vision", "Document Processing", "Knowledge Base Systems", "Blockchain"],
  },
  {
    title: "Research computing",
    skills: ["HPC (LUMI supercomputer)", "Linux", "Docker", "Git", "CI/CD"],
  },
  {
    title: "Languages",
    skills: ["Python", "Java", "TypeScript", "JavaScript", "C", "C++", "Solidity"],
  },
  {
    title: "Frameworks",
    skills: ["FastAPI", "Django", "React", "React Native", "Node.js", "Express.js"],
  },
  {
    title: "Data stores",
    skills: ["PostgreSQL", "MySQL", "FAISS", "PgVector", "Vector Databases"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      index="07"
      label="Skills"
      title="Skills"
    >
      <dl className="grid gap-4 sm:gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {CATEGORIES.map((category) => (
          <Reveal
            key={category.title}
            className="card h-full p-6"
          >
            <dt className="flex items-center gap-3 font-display text-lg font-semibold text-foreground">
              <span className="h-4 w-1 rounded-full bg-primary" aria-hidden="true" />
              {category.title}
            </dt>
            <dd className="mt-4 flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span key={skill} className="chip bg-background text-foreground/80">
                  {skill}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
