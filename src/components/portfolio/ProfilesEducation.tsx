import { Code2, Github, Linkedin, Swords, Trophy, GraduationCap } from "lucide-react";
import { Section } from "./Section";
import { EDUCATION, LINKS } from "@/data/portfolio";

const PROFILES = [
  { name: "GitHub", handle: "kishannkumargupta", href: LINKS.github, icon: Github },
  { name: "LinkedIn", handle: "kishankumarrgupta", href: LINKS.linkedin, icon: Linkedin },
  { name: "LeetCode", handle: "Codebykishan", href: LINKS.leetcode, icon: Code2 },
  { name: "CodeChef", handle: "shoyohinata", href: LINKS.codechef, icon: Trophy },
  { name: "Codeforces", handle: "arima_kosei", href: LINKS.codeforces, icon: Swords },
];

export function Profiles() {
  return (
    <Section
      id="profiles"
      index="06"
      title="Coding Profiles"
      subtitle="Where I code, compete and contribute."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROFILES.map((p, i) => (
          <li key={p.name} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer noopener"
              className="glass card-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <p.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{p.name}</span>
                <span className="block truncate font-mono text-xs text-muted-foreground">
                  @{p.handle}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="07" title="Education" subtitle="Academic foundation.">
      <ul className="grid gap-4">
        {EDUCATION.map((e, i) => (
          <li
            key={`${e.school}-${e.detail}`}
            className="reveal glass card-hover grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl p-5 sm:p-6"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 sm:flex sm:items-start sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <h3 className="text-base font-semibold sm:text-lg">{e.school}</h3>
                <p className="text-sm text-muted-foreground">{e.detail}</p>
              </div>
              <div className="mt-2 shrink-0 sm:mt-0 sm:text-right">
                <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                <p className="font-mono text-sm text-primary">{e.score}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
