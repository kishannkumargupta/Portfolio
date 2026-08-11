import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-portfolio";

export function Section({
  id,
  index,
  title,
  subtitle,
  children,
}: {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <section id={id} ref={ref} className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="reveal mb-10 sm:mb-14">
          <span className="font-mono text-xs tracking-widest text-primary">
            {index} — {title.toUpperCase()}
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          )}
          <div
            className="mt-6 h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, color-mix(in oklab, var(--cyan) 60%, transparent), transparent)",
            }}
          />
        </header>
        {children}
      </div>
    </section>
  );
}
