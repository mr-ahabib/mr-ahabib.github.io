import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CV_URL } from "@/lib/profile";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Research", href: "#research" },
  { name: "Publications", href: "#publications" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Honours", href: "#honours" },
  { name: "Contact", href: "#contact" },
];

const HEADER_OFFSET = 72;

function scrollToSection(href: string) {
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  const y = href === "#home" ? 0 : el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 1;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let raf = 0;
    // Active section = the last one whose top has passed a line just below the
    // fixed header. Works for tall sections and several on screen at once.
    const update = () => {
      raf = 0;
      setIsScrolled(window.scrollY > 16);
      const line = window.scrollY + HEADER_OFFSET + 28;
      const sections = document.querySelectorAll<HTMLElement>("section[id]");
      let current = "home";
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top + window.scrollY <= line) current = sec.id;
      });
      if (sections.length && window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b bg-background/90 backdrop-blur-md transition-colors duration-200 ${
        isScrolled || menuOpen ? "border-border" : "border-transparent"
      }`}
    >
      <motion.span
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-primary"
      />
      <div className="container-wide flex h-16 items-center justify-between gap-6">
        <a
          href="#home"
          onClick={go("#home")}
          aria-label="Md. Ahashan Habib, home"
          className="group shrink-0"
        >
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Sections">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={go(link.href)}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-primary/[0.08] font-medium text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline hidden px-3.5 py-2 sm:inline-flex"
          >
            <Download size={15} /> CV
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md text-foreground hover:bg-secondary xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-border bg-background xl:hidden" aria-label="Sections">
          <div className="container-wide grid grid-cols-2 gap-x-6 py-3 sm:grid-cols-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={go(link.href)}
                  className={`border-b border-border py-3 text-sm ${
                    isActive ? "font-medium text-primary" : "text-foreground"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-b border-border py-3 text-sm text-foreground sm:hidden"
            >
              <Download size={15} /> Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
