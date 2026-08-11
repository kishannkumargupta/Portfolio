import { Section } from "./Section";

const NODES = [
  { id: "req", label: "Natural Language Request", sub: "“Refresh the database”", x: 6, y: 8 },
  { id: "llm", label: "LLM Processing", sub: "Understands the request", x: 6, y: 42 },
  { id: "agent", label: "AI Agent", sub: "Plans the workflow", x: 38, y: 25 },
  { id: "valid", label: "Validation / Decision", sub: "Checks before executing", x: 70, y: 8 },
  { id: "dbauto", label: "Database Automation", sub: "Secure refresh workflow", x: 70, y: 42 },
  { id: "result", label: "Result", sub: "Outcome returned to user", x: 70, y: 74 },
];

const EDGES: [string, string][] = [
  ["req", "llm"],
  ["llm", "agent"],
  ["agent", "valid"],
  ["valid", "dbauto"],
  ["dbauto", "result"],
];


const pos = Object.fromEntries(NODES.map((n) => [n.id, n]));

export function AgentShowcase() {
  return (
    <Section
      id="agent"
      index="04"
      title="GenAI / AI Agent Showcase"
      subtitle="Database automation with an AI-agent approach — natural-language request in, secure database workflow out."
    >
      <div className="reveal glass glow-ring overflow-hidden rounded-2xl p-4 sm:p-8">
        <div className="relative w-full overflow-x-auto">
          <div className="relative min-w-[640px]" style={{ aspectRatio: "16 / 9" }}>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {EDGES.map(([a, b]) => {
                const from = pos[a]!;
                const to = pos[b]!;
                const x1 = from.x + 11;
                const y1 = from.y + 7;
                const x2 = to.x;
                const y2 = to.y + 7;
                const d = `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
                return (
                  <g key={`${a}-${b}`}>
                    <path d={d} fill="none" stroke="var(--border)" strokeWidth="0.4" />
                    <path
                      d={d}
                      fill="none"
                      stroke="var(--cyan)"
                      strokeWidth="0.5"
                      strokeDasharray="4 10"
                      style={{ animation: "dash-flow 3s linear infinite" }}
                    />
                  </g>
                );
              })}
            </svg>

            {NODES.map((n, i) => (
              <div
                key={n.id}
                className="absolute w-[24%] rounded-xl border border-border bg-card/80 p-3 backdrop-blur-md transition-colors hover:border-primary/60"
                style={{
                  left: `${n.x}%`,
                  top: `${n.y}%`,
                  animation: `rise .6s cubic-bezier(.22,1,.36,1) ${i * 140}ms both`,
                }}
              >
                <span className="block font-mono text-[10px] uppercase tracking-widest text-primary">
                  node {i + 1}
                </span>
                <span className="mt-1 block text-sm font-semibold leading-tight">
                  {n.label}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">{n.sub}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-muted-foreground sm:text-sm">
          Workflow of the database automation work in my HCLTech role: LLM integration
          interprets a natural-language request, an AI agent plans the steps, and the
          database refresh workflow runs securely in Python after validation. This is a
          separate area of work from my Ignition / industrial automation responsibilities.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { k: "LLM Integration", v: "Interprets natural-language requests" },
          { k: "AI Agent Approach", v: "Plans and runs the workflow" },
          { k: "Database Automation", v: "Secure refresh workflows in Python" },
        ].map((c, i) => (
          <div
            key={c.k}
            className="reveal glass card-hover rounded-2xl p-5"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <h3 className="text-sm font-semibold text-primary">{c.k}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.v}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
