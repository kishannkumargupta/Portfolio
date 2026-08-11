import { Briefcase, Cpu, Database, GraduationCap } from "lucide-react";
import { Section } from "./Section";
import { EDUCATION, EXPERIENCE, PERSON } from "@/data/portfolio";

const TECHNICAL_FACTS = [
  { icon: Briefcase, label: "Current", value: "Software Engineer, HCLTech" },
  { icon: Cpu, label: "Focus", value: "LLM Automation & AI Agents" },
  { icon: Database, label: "Systems", value: "Python · FastAPI · Ignition" },
];

const PRIMARY_EDUCATION = EDUCATION[0]!;

export function About() {
  return (
    <Section
      id="about"
      index="01"
      title="About"
      subtitle="Software engineering across two distinct areas: GenAI/AI agents and industrial automation."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4">
          <article className="reveal glass glow-ring card-hover grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl border-primary/30 p-5 sm:p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                  Education
                </span>
                <span className="font-mono text-xs text-muted-foreground">Graduated 2024</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold sm:text-2xl">NIT Raipur</h3>
              <p className="mt-1 text-base font-medium text-foreground sm:text-lg">
                Computer Science and Engineering
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {PRIMARY_EDUCATION.school} · B.Tech
              </p>
            </div>
          </article>

          <div className="reveal glass card-hover rounded-2xl p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              I'm <span className="font-medium text-foreground">{PERSON.name}</span>, a Software
              Engineer at HCLTech in Chennai, Tamil Nadu, India, with production experience building
              LLM-powered automation and custom AI agents for enterprise database and
              industrial-workflow systems.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              I work across two separate areas: an Intelligent DB Refresh Automation System where a
              custom AI agent turns natural-language requests into secure, validated database
              refresh workflows, and — separately — Python-based industrial workflows inside the
              Ignition platform integrated with MySQL.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              My strongest personal build is the CID Investigation System: a FastAPI + React
              case-management platform with district-level access control, semantic and cross-modal
              search (CLIP, FAISS) and a LangChain RAG assistant with a groundedness guardrail. I
              hold a B.Tech in Computer Science from NIT Raipur and keep sharp on DSA across
              LeetCode, CodeChef and Codeforces.
            </p>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {TECHNICAL_FACTS.map((f, i) => (
            <li
              key={f.label}
              className="reveal glass card-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <f.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {f.label}
                </span>
                <span className="block text-sm font-medium">{f.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="02" title="Experience" subtitle="Where the work happens.">
      <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
        {EXPERIENCE.map((e) => (
          <li key={e.company} className="reveal relative">
            <span
              className={`absolute -left-[31px] top-6 grid h-3.5 w-3.5 place-items-center rounded-full sm:-left-[39px] ${
                e.highlight ? "bg-primary" : "bg-muted-foreground"
              }`}
              aria-hidden="true"
            >
              {e.highlight && (
                <span className="absolute h-6 w-6 animate-ping rounded-full bg-primary/25" />
              )}
            </span>
            <article
              className={`glass card-hover rounded-2xl p-6 sm:p-8 ${
                e.highlight ? "glow-ring" : ""
              }`}
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:flex sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold sm:text-xl">{e.role}</h3>
                  <p className="text-sm text-primary">{e.company}</p>
                </div>
                {e.highlight && (
                  <span className="shrink-0 rounded-full border border-primary/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                {e.period} · {e.location}
              </p>
              {e.areas && (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {e.areas.map((a) => (
                    <div
                      key={a.title}
                      className="rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/60"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                        {a.kind}
                      </span>
                      <h4 className="mt-1 text-base font-semibold">{a.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {a.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {a.stack.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {e.points && (
                <ul className="mt-4 space-y-3">
                  {e.points.map((p) => (
                    <li
                      key={p}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {e.stack && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {e.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
