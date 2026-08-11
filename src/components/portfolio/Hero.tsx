import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { PERSON, RESUME_URL } from "@/data/portfolio";
import { useTypewriter } from "@/hooks/use-portfolio";

const CODE_LINES = [
  { t: "$ ", c: "whoami", cls: "text-primary" },
  { t: "> ", c: "Kishan Kumar Gupta — Software Engineer @ HCLTech", cls: "text-foreground" },
  { t: "$ ", c: "cat focus.json", cls: "text-primary" },
  { t: "  ", c: '{ "genai": "LangChain + RAG + agents", "automation": "Ignition / PLC", "lang": "Python" }', cls: "text-muted-foreground" },
  { t: "$ ", c: "agent.run('refresh database')", cls: "text-primary" },
  { t: "✓ ", c: "workflow executed securely", cls: "text-[color:var(--lime)]" },
];

export function Hero() {
  const typed = useTypewriter([
    "GenAI Engineer",
    "AI Agent Builder",
    "Software Engineer",
    "LLM Automation",
  ]);

  return (
    <section id="top" className="relative px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Available for GenAI & Software Engineering roles
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="block text-gradient">Kishan Kumar</span>
            <span className="block">Gupta</span>
          </h1>

          <p className="mt-5 font-mono text-base text-muted-foreground sm:text-lg">
            <span className="text-foreground">{typed}</span>
            <span className="animate-caret text-primary">▌</span>
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {PERSON.title} — building with LLMs and AI agents for database automation,
            and developing industrial automation workflows with Ignition at HCLTech.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="glow-ring inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={RESUME_URL}
              download="Kishan_Kumar_Gupta_Resume.pdf"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="min-w-0 animate-float">
          <div className="glass glow-ring overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-[color:var(--lime)]/60" />
              <span className="h-3 w-3 rounded-full bg-primary/60" />
              <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
                ~/kishan — zsh
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-5 font-mono text-[11px] leading-6 sm:text-xs">
              {CODE_LINES.map((l, i) => (
                <div key={i} className="animate-rise" style={{ animationDelay: `${300 + i * 180}ms` }}>
                  <span className="text-primary">{l.t}</span>
                  <span className={l.cls}>{l.c}</span>
                </div>
              ))}
              <div className="animate-rise" style={{ animationDelay: "1500ms" }}>
                <span className="text-primary">$ </span>
                <span className="animate-caret">▌</span>
              </div>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
