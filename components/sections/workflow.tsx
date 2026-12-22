import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { WORKFLOW_STEPS } from "@/lib/constants";
import { WorkflowGraph } from "@/components/sections/workflow-graph";

export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="How It Works"
            title="A controlled workflow from request to verified report."
            description="LangGraph owns state transitions and routing, while a decoupled runtime package runs the dynamic tool-calling loop."
          />
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover whitespace-nowrap shrink-0"
          >
            Read architecture overview
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <WorkflowGraph />

        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-accent">
                  {item.step}
                </span>
                <span className="rounded border border-border-subtle bg-panel px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {item.kind}
                </span>
              </div>
              <h3 className="text-[17px] font-medium tracking-[-0.01em] text-ink">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {item.description}
              </p>
              <p className="mt-auto border-t border-border-subtle pt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
