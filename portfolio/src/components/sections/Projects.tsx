import { ArrowUpRight, Github } from "lucide-react";
import { Reveal, Section } from "@/components/Section";
import { GITHUB_URL } from "@/lib/profile";

type Project = {
  title: string;
  domain: string;
  link: string;
  description: string;
  tags: string[];
};

const DEPLOYED: Project[] = [
  {
    title: "Islamic GPT",
    domain: "gpt-dev.asf.sh",
    link: "https://gpt-dev.asf.sh/",
    description:
      "An Islamic knowledge assistant that answers in Bangla and English, with references from the Qur'an, Hadith and scholars.",
    tags: ["LLM", "RAG", "FastAPI", "React", "PgVector"],
  },
  {
    title: "ASF GPT Support Console",
    domain: "support-console.asf.sh",
    link: "https://support-console.asf.sh/login",
    description:
      "The knowledge base console for the ASF GPT answer engine. Staff sign in here to manage what the assistant answers from.",
    tags: ["Knowledge Base", "LLM", "Next.js"],
  },
  {
    title: "DoceanAI Cloud",
    domain: "doceanai.cloud",
    link: "https://doceanai.cloud/",
    description:
      "OCR and document understanding in the cloud. It turns scanned files into searchable knowledge bases.",
    tags: ["OCR", "LLM", "Knowledge Base", "FastAPI", "React"],
  },
  {
    title: "AI Medical LMS",
    domain: "ai-lms.eatlbd.com",
    link: "https://ai-lms.eatlbd.com/",
    description:
      "A learning platform for medical students with an LLM tutor, RAG over course material and auto-generated assessments. Used by 800+ students.",
    tags: ["LLMs", "RAG", "Vector DB", "FastAPI", "React"],
  },
];

const OPEN_SOURCE: Project[] = [
  {
    title: "Bangla PDF RAG System",
    domain: "mr-ahabib/RAG_API",
    link: "https://github.com/mr-ahabib/RAG_API",
    description:
      "Question answering over Bangla PDFs using OCR, semantic search and an LLM.",
    tags: ["FastAPI", "RAG", "FAISS", "OCR"],
  },
  {
    title: "RAG Q&A and MCQ Generator",
    domain: "mr-ahabib/RAG_MCQ_QA",
    link: "https://github.com/mr-ahabib/RAG_MCQ_QA",
    description:
      "Chat with your documents and generate MCQs from them. FastAPI backend, React frontend.",
    tags: ["FastAPI", "FAISS", "RAG", "Llama"],
  },
  {
    title: "DocLink",
    domain: "mr-ahabib/DocLink",
    link: "https://github.com/mr-ahabib/DocLink",
    description:
      "Mobile app for health records, with symptom-based disease classification and OCR for scanning documents.",
    tags: ["React Native", "TypeScript", "MySQL", "OCR"],
  },
  {
    title: "Book Critic App",
    domain: "mr-ahabib/Book_Critic",
    link: "https://github.com/mr-ahabib/Book_Critic",
    description:
      "Mobile app for finding, reviewing and discussing books.",
    tags: ["React Native", "TypeScript", "Express.js", "Redux"],
  },
  {
    title: "ShopSphere",
    domain: "mr-ahabib",
    link: GITHUB_URL,
    description:
      "Mobile shopping app with product browsing, wishlist and cart.",
    tags: ["React Native", "TypeScript", "Expo"],
  },
  {
    title: "Django LMS",
    domain: "mr-ahabib",
    link: GITHUB_URL,
    description: "LMS backend with role-based access, JWT auth, Stripe payments and REST APIs.",
    tags: ["Django", "Python", "Stripe", "MySQL"],
  },
];

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="05"
      label="Projects"
      title="Projects"
      lead="Things I built at work and on my own. The first four are live."
      aside={
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <Github size={16} /> GitHub profile
        </a>
      }
    >
      <p className="eyebrow text-muted-foreground">Live products</p>
      <div className="mt-4 grid gap-5 md:grid-cols-2 min-[1800px]:grid-cols-4">
        {DEPLOYED.map((project, i) => (
          <Reveal
            key={project.title}
            delay={i * 0.06}
            className="h-full"
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full flex-col p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  {project.domain}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </div>
              <h3 className="mt-4 text-2xl text-foreground transition-colors group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <Tags tags={project.tags} />
            </a>
          </Reveal>
        ))}
      </div>

      <p className="eyebrow mt-14 text-muted-foreground">Open source</p>
      <div className="mt-4 grid gap-x-12 border-t border-border md:grid-cols-2 2xl:grid-cols-3">
        {OPEN_SOURCE.map((project) => (
          <Reveal key={project.title}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full border-b border-border py-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                />
              </div>
              <p className="mb-3 mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <Tags tags={project.tags} />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
