import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "./Section";
import { LINKS, PERSON, RESUME_URL } from "@/data/portfolio";

export function Contact() {
  return (
    <Section
      id="contact"
      index="08"
      title="Contact"
      subtitle="Open to GenAI and software engineering opportunities. Let's build something."
    >
      <div className="reveal glass glow-ring overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Let's talk about <span className="text-gradient">AI agents</span>.
            </h3>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              The fastest way to reach me is email — I reply to everything.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSON.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={RESUME_URL}
                download="Kishan_Kumar_Gupta_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>

          <ul className="grid gap-3">
            {[
              { icon: Mail, label: PERSON.email, href: `mailto:${PERSON.email}` },
              { icon: Phone, label: PERSON.phone, href: `tel:${PERSON.phone}` },
              { icon: MapPin, label: PERSON.location },
              { icon: Github, label: "github.com/kishannkumargupta", href: LINKS.github },
              { icon: Linkedin, label: "linkedin.com/in/kishankumarrgupta", href: LINKS.linkedin },
            ].map((r) => {
              const inner = (
                <span className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                    <r.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="truncate text-sm">{r.label}</span>
                </span>
              );
              return (
                <li key={r.label} className="rounded-xl border border-border bg-card/50 p-3">
                  {r.href ? (
                    <a
                      href={r.href}
                      target={r.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      className="block transition-opacity hover:opacity-80"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className="mt-12 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-6">
        <p className="min-w-0 truncate font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PERSON.name}
        </p>
        <a
          href="#top"
          className="shrink-0 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          back to top ↑
        </a>
      </footer>
    </Section>
  );
}
