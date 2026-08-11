import { useState } from "react";
import { ExternalLink, Github, KeyRound } from "lucide-react";
import { Section } from "./Section";
import { PROJECTS } from "@/data/portfolio";

export function Projects() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Section
      id="projects"
      index="03"
      title="Featured Projects"
      subtitle="Shipped engineering work — an investigation case-management platform with GenAI search, and a civic grievance platform in real use."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <article
            key={p.name}
            className={`reveal glass card-hover group relative overflow-hidden rounded-2xl p-6 sm:p-7 ${
              p.featured ? "glow-ring border-primary/40 md:col-span-2 sm:p-9" : ""
            }`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-70 ${
                p.featured ? "opacity-60" : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(circle, color-mix(in oklab, var(--violet) 55%, transparent), transparent 70%)",
              }}
            />
            <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <span className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary">
                  {p.tag}
                  {p.featured && (
                    <span className="rounded-full border border-primary/40 px-2 py-0.5 text-[10px]">
                      Featured
                    </span>
                  )}
                </span>
                <h3
                  className={`mt-1 truncate font-semibold ${
                    p.featured ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
                  {p.name}
                </h3>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                0{i + 1}
              </span>
            </div>

            <p
              className={`relative mt-3 leading-relaxed text-muted-foreground ${
                p.featured ? "max-w-3xl text-base" : "text-sm"
              }`}
            >
              {p.overview}
            </p>

            {p.details && p.details.length > 0 && (
              <div className="relative mt-5 grid gap-4 sm:grid-cols-2">
                {p.details.map((d) => (
                  <div
                    key={d.heading}
                    className="rounded-xl border border-border bg-card/60 p-4"
                  >
                    <h4 className="text-sm font-semibold text-primary">{d.heading}</h4>
                    <ul className="mt-2 space-y-1.5">
                      {d.items.map((it) => (
                        <li
                          key={it}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}


            <ul className="relative mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="relative mt-6 flex flex-wrap items-center gap-3">
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              )}
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              {p.credentials && (
                <button
                  type="button"
                  onClick={() => setOpen(open === p.name ? null : p.name)}
                  aria-expanded={open === p.name}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  {p.note}
                </button>
              )}
            </div>

            {p.credentials && open === p.name && (
              <dl className="relative mt-4 grid gap-2 rounded-xl border border-border bg-secondary/50 p-4 font-mono text-xs">
                {p.credentials.map((c) => (
                  <div key={c.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <dt className="text-muted-foreground">{c.label}:</dt>
                    <dd className="truncate text-foreground">{c.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
