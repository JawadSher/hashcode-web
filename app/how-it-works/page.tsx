import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SITE, WORKFLOW_STEPS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "High-level architecture and execution lifecycle of HashCode: LangGraph workflow orchestration, decoupled tool runtime, permissions, and validation.",
};

const OWNERSHIP_ROWS = [
  {
    concern: "Workflow state & routing",
    owner: "graph/ (builder.py, edges.py, nodes.py)",
    notes: "Compiles the StateGraph and routes between conversation and project paths.",
  },
  {
    concern: "LLM ↔ tool conversation loop",
    owner: "runtime/agent_loop.py",
    notes: "Single dynamic runtime loop with no direct dependency on LangGraph.",
  },
  {
    concern: "Validation & permission gating",
    owner: "runtime/tool_executor.py & permissions/",
    notes: "Validates schemas, checks mode surfaces, applies allow/ask/deny policy.",
  },
  {
    concern: "Tool implementations & envelopes",
    owner: "tools/ via ToolRegistry.execute",
    notes: "Normalizes outputs, errors, durations, and truncation across all 29 tools.",
  },
  {
    concern: "Approved edit application",
    owner: "graph/nodes.apply_changes",
    notes: "Reuses the same registry with backups and syntax validation.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="accent">Architecture Overview</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl leading-[1.1]">
            One workflow graph. One decoupled tool runtime.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            LangGraph owns the high-level state transitions and routing, while a
            dedicated <code className="font-mono text-sm text-ink">runtime/</code>{" "}
            package owns the dynamic LLM tool-calling conversation. Neither layer
            duplicates the other&apos;s loop.
          </p>
        </div>

        {/* Execution Lifecycle */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
            Request lifecycle
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-accent">
                    Step {item.step}
                  </span>
                  <span className="rounded border border-border-subtle bg-panel px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {item.kind}
                  </span>
                </div>
                <h3 className="text-[17px] font-medium text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
                <p className="mt-auto border-t border-border-subtle pt-3 font-mono text-[11px] text-ink-muted">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Ownership Table */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
            Orchestration &amp; ownership boundaries
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            Enforced by automated architecture tests (<code className="font-mono text-xs text-ink">tests/test_architecture.py</code>) inside the HashCode repository.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border-subtle bg-panel font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Concern</th>
                  <th className="px-5 py-3 font-medium">Single Owner</th>
                  <th className="px-5 py-3 font-medium">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {OWNERSHIP_ROWS.map((row) => (
                  <tr key={row.concern}>
                    <td className="px-5 py-4 font-medium text-ink">{row.concern}</td>
                    <td className="px-5 py-4 font-mono text-xs text-accent">{row.owner}</td>
                    <td className="px-5 py-4 text-ink-secondary">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href={`${SITE.githubUrl}/blob/main/docs/architecture.md`} external>
            Read full architecture.md on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/getting-started" variant="secondary">
            Getting Started
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
