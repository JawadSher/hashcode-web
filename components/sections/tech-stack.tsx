import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TECH_STACK } from "@/lib/constants";

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Stack"
          title="Built on proven Python & agent infrastructure."
          description="Only technologies actively declared in HashCode's pyproject.toml and runtime are listed here."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((tech) => (
            <a
              key={tech.name}
              href={tech.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 card-lift rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong hover:bg-panel hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-sm font-semibold text-ink">
                  {tech.name}
                </h3>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-muted transition-colors group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                {tech.role}
              </p>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {tech.detail}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
