import { lazy, Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Research } from "@/components/sections/Research";
import { Publications } from "@/components/sections/Publications";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Honours } from "@/components/sections/Honours";
import { Contact } from "@/components/sections/Contact";

// The assistant is not needed for first paint — load it in its own chunk.
const Chatbot = lazy(() => import("@/components/Chatbot").then((m) => ({ default: m.Chatbot })));

export default function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Research />
        <Publications />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Honours />
        <Contact />
      </main>

      <Footer />

      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
    </div>
  );
}
