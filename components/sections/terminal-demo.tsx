"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { TERMINAL_DEMO_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { TerminalStep } from "@/types";

function stepColor(kind: TerminalStep["kind"]): string {
  switch (kind) {
    case "prompt":
      return "text-ink font-medium";
    case "status":
      return "text-ink-muted";
    case "tool":
      return "text-accent";
    case "finding":
      return "text-ink-secondary";
    case "diff":
      return "text-ink";
    case "approval":
      return "text-warning";
    case "success":
      return "text-success";
    case "output":
      return "text-ink";
  }
}

function prefixColor(kind: TerminalStep["kind"]): string {
  switch (kind) {
    case "prompt":
      return "text-ink";
    case "status":
      return "text-ink-muted";
    case "tool":
      return "text-accent";
    case "finding":
      return "text-ink-secondary";
    case "diff":
      return "text-ink-muted";
    case "approval":
      return "text-warning";
    case "success":
      return "text-success";
    case "output":
      return "text-accent";
  }
}

export function TerminalDemo() {
  const [visibleCount, setVisibleCount] = useState(TERMINAL_DEMO_STEPS.length);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  function runDemo() {
    clearTimer();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisibleCount(TERMINAL_DEMO_STEPS.length);
      setIsRunning(false);
      return;
    }

    setIsRunning(true);
    setVisibleCount(0);

    let index = 0;
    const tick = () => {
      index += 1;
      setVisibleCount(index);
      if (index < TERMINAL_DEMO_STEPS.length) {
        timerRef.current = window.setTimeout(
          tick,
          TERMINAL_DEMO_STEPS[index].delayMs
        );
      } else {
        setIsRunning(false);
        timerRef.current = null;
      }
    };

    timerRef.current = window.setTimeout(tick, 180);
  }

  function resetDemo() {
    clearTimer();
    setIsRunning(false);
    setVisibleCount(1);
  }

  const isComplete = visibleCount >= TERMINAL_DEMO_STEPS.length && !isRunning;

  return (
    <section
      id="demo"
      aria-label="Illustrative terminal demonstration"
      className="pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-border-subtle bg-panel shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
          {/* Title bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-surface px-4 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#34343a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34343a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34343a]" />
              </div>
              <span className="inline-flex items-center gap-1.5 truncate font-mono text-xs text-ink-muted">
                <TerminalIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                hashcode — build · ask
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={runDemo}
                className="inline-flex h-7 items-center gap-1.5 rounded border border-border-subtle bg-panel px-2.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-border-strong hover:bg-panel-hover cursor-pointer"
              >
                <Play className="h-3 w-3 text-accent" aria-hidden="true" />
                {isRunning ? "Running…" : isComplete ? "Replay" : "Run demo"}
              </button>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex h-7 items-center gap-1.5 rounded border border-border-subtle bg-transparent px-2.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* Terminal output */}
          <div
            aria-live="polite"
            className="min-h-[340px] sm:min-h-[360px] p-4 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed overflow-x-auto"
          >
            <div className="flex flex-col gap-3">
              {TERMINAL_DEMO_STEPS.slice(0, visibleCount).map((line) => (
                <div
                  key={line.id}
                  className={cn(
                    "terminal-line-enter flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4",
                    line.kind === "prompt" &&
                      "rounded-md border-l-2 border-accent bg-surface/80 px-3 py-2",
                    line.kind === "approval" &&
                      "rounded-md border-l-2 border-warning bg-[rgba(210,153,34,0.06)] px-3 py-2"
                  )}
                >
                  {line.prefix ? (
                    <span
                      className={cn(
                        "w-[112px] shrink-0 text-[11px] font-medium tracking-wide",
                        prefixColor(line.kind)
                      )}
                    >
                      {line.prefix}
                    </span>
                  ) : null}

                  <div className="min-w-0 flex-1">
                    {line.kind === "diff" ? (
                      <pre className="whitespace-pre-wrap break-words rounded-md border border-border-subtle bg-canvas/80 px-3 py-2 text-[12px]">
                        {line.text.split("\n").map((diffLine, idx) => (
                          <span
                            key={idx}
                            className={cn(
                              "block",
                              diffLine.startsWith("-")
                                ? "text-danger"
                                : diffLine.startsWith("+")
                                  ? "text-success"
                                  : "text-ink-secondary"
                            )}
                          >
                            {diffLine}
                          </span>
                        ))}
                      </pre>
                    ) : (
                      <p className={cn("whitespace-pre-wrap break-words", stepColor(line.kind))}>
                        {line.text}
                      </p>
                    )}
                    {line.meta ? (
                      <p className="mt-1 text-[11px] text-ink-muted">{line.meta}</p>
                    ) : null}
                  </div>
                </div>
              ))}

              {isRunning ? (
                <div className="flex items-center gap-2 pl-1 text-xs text-ink-muted">
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse"
                    aria-hidden="true"
                  />
                  <span>Working…</span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Footer status strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-surface/60 px-4 py-2 font-mono text-[11px] text-ink-muted">
            <span>Illustrative workflow — not a live connection to the agent</span>
            <span>Shift+Tab mode · Ctrl+P commands</span>
          </div>
        </div>
      </div>
    </section>
  );
}
