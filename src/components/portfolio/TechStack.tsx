import { useState } from "react";
import { Section } from "./Section";
import { STACK } from "@/data/portfolio";

export function TechStack() {
  const [group, setGroup] = useState(STACK[0]!.group);
  const active = STACK.find((s) => s.group === group) ?? STACK[0]!;

  return (
    <Section
      id="stack"
      index="05"
      title="Tech Stack"
      subtitle="The tools I build with every day."
    >
      <div className="reveal flex flex-wrap gap-2">
        {STACK.map((s) => (
          <button
            key={s.group}
            type="button"
            onClick={() => setGroup(s.group)}
            aria-pressed={group === s.group}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              group === s.group
                ? "glow-ring bg-primary text-primary-foreground"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
          >
            {s.group}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {active.items.map((item, i) => (
          <li
            key={item}
            className="glass card-hover group relative overflow-hidden rounded-xl px-4 py-5 text-center"
            style={{ animation: `rise .5s cubic-bezier(.22,1,.36,1) ${i * 45}ms both` }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-40 transition-opacity group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--cyan), transparent)",
              }}
            />
            <span className="block truncate text-sm font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
