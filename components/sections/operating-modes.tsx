"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check, Shield, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { OPERATING_MODES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function OperatingModesSection() {
  const [activeId, setActiveId] = useState<(typeof OPERATING_MODES)[number]["id"]>("build");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeMode =
    OPERATING_MODES.find((mode) => mode.id === activeId) ?? OPERATING_MODES[0];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = OPERATING_MODES.length;
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextMode = OPERATING_MODES[nextIndex];
    setActiveId(nextMode.id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section
      id="modes"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operating Modes"
          title="Four modes enforced in code, not just in prompts."
          description="Switch with Shift+Tab or /mode. Each mode derives its allowed tool surface directly from registry metadata."
        />

        <div
          role="tablist"
          aria-label="HashCode operating modes"
          className="mt-10 grid grid-cols-2 gap-2 sm:inline-flex sm:rounded-lg sm:border sm:border-border-subtle sm:bg-surface sm:p-1"
        >
          {OPERATING_MODES.map((mode, index) => {
            const selected = mode.id === activeMode.id;
            return (
              <button
                key={mode.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${mode.id}`}
                aria-selected={selected}
                aria-controls={`panel-${mode.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(mode.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "rounded-md px-4 py-2 font-mono text-xs font-medium transition-colors cursor-pointer border sm:border-transparent",
                  selected
                    ? "bg-panel text-ink border-border-strong sm:border-border-subtle"
                    : "bg-surface sm:bg-transparent text-ink-secondary border-border-subtle hover:text-ink"
                )}
              >
                {mode.title}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeMode.id}`}
          aria-labelledby={`tab-${activeMode.id}`}
          className="mt-6 rounded-xl border border-border-subtle bg-surface p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {activeMode.title} Mode
                </h3>
                <Badge tone={activeMode.allowsWrites ? "warning" : "accent"}>
                  {activeMode.badge}
                </Badge>
              </div>

              <p className="text-[15px] leading-relaxed text-ink-secondary">
                {activeMode.summary}
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                    Best for
                  </h4>
                  <ul className="space-y-2">
                    {activeMode.bestFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-secondary">
                        <Check className="h-4 w-4 shrink-0 text-success mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                    Enforced guardrails
                  </h4>
                  <ul className="space-y-2">
                    {activeMode.restrictions.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-secondary">
                        <Shield className="h-4 w-4 shrink-0 text-accent mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 rounded-lg border border-border-subtle bg-panel p-5">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                Capability Matrix
              </h4>
              <dl className="divide-y divide-border-subtle font-mono text-xs">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-ink-muted">File writes</dt>
                  <dd className={activeMode.allowsWrites ? "text-warning" : "text-success"}>
                    {activeMode.allowsWrites ? "Permission-gated" : "Blocked"}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-ink-muted">Execute scope</dt>
                  <dd className="text-ink">{activeMode.executeScope}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-ink-muted">Destructive ops</dt>
                  <dd className={activeMode.allowsDestructive ? "text-warning" : "text-success"}>
                    {activeMode.allowsDestructive ? "Approval required" : "Blocked"}
                  </dd>
                </div>
              </dl>

              <p className="text-xs leading-relaxed text-ink-muted">
                {activeMode.offeredToolsSummary}
              </p>

              <div className="mt-auto rounded-md border border-border-subtle bg-canvas p-3 font-mono text-[11px] text-ink-secondary">
                <p className="inline-flex items-center gap-1.5 text-ink-muted mb-1">
                  <Terminal className="h-3 w-3" aria-hidden="true" />
                  /mode {activeMode.id}
                </p>
                <p>&ldquo;{activeMode.samplePrompt}&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
