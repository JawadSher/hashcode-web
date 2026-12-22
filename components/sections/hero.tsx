import { ArrowRight, Check, ShieldCheck, Terminal } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export function Hero() {
  return (
    <section className="hero-section relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-br from-[bg-panel] via-[bg-surface] to-[bg-panel] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(86,139,255,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8">
        <div className="flex max-w-2xl flex-col items-start text-left">
          <div className="animate-hero-rise mb-6 flex flex-wrap items-center gap-2">
            <Badge tone="warning">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-warning" aria-hidden="true" />
              v{SITE.version} {SITE.statusLabel}
            </Badge>
            <Badge tone="neutral">Open Source · {SITE.license} License</Badge>
          </div>

          <h1 className="animate-hero-rise-delay-1 text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[60px]">
            Your AI Software Engineer.
            <br />
            <span className="text-ink-secondary">Right in your terminal.</span>
          </h1>

          <p className="animate-hero-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Understand codebases, investigate errors, and apply validated code changes
            with a LangGraph-powered agent that asks before modifying your files.
          </p>

          <div className="animate-hero-rise-delay-3 mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <ButtonLink href="/getting-started" size="lg">
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={SITE.githubUrl} external variant="secondary" size="lg">
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              Explore on GitHub
            </ButtonLink>
          </div>

          <p className="animate-hero-rise-delay-3 mt-6 font-mono text-xs text-ink-muted">
            Python {SITE.pythonRequirement} · LangGraph · Groq · Tavily (opt-in) · uv
          </p>
        </div>

        <div
          role="img"
          aria-label="Illustration of HashCode's controlled coding workflow"
          className="hero-visual relative mx-auto w-full max-w-[500px] py-4 sm:py-8 lg:py-12"
        >
          <div className="hero-visual-card hero-visual-back absolute inset-x-8 bottom-10 top-6 rounded-2xl border border-border-subtle bg-surface/80 p-5 opacity-60 sm:inset-x-12 sm:bottom-12 sm:top-8" aria-hidden="true">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              LangGraph workflow
            </div>
            <div className="mt-7 flex flex-col gap-3">
              {["inspect_project", "investigate_error", "agent_loop"].map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-lg border border-border-subtle/80 bg-panel/80 px-3 py-2.5">
                  <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
                  <span className="font-mono text-xs text-ink-secondary">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual-card hero-visual-front relative mx-3 rounded-2xl border border-border-strong bg-panel p-4 sm:mx-6 sm:p-5">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-ink-secondary">
                <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                hashcode / build
              </div>
              <span className="rounded-full border border-success/30 bg-[rgba(63,185,80,0.1)] px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-success">ready</span>
            </div>
            <div className="space-y-4 py-5 font-mono text-[11px] sm:text-xs">
              <p className="text-ink-muted"><span className="text-accent">›</span> Investigate failing settings test</p>
              <div className="rounded-lg border border-border-subtle bg-canvas/70 p-3">
                <div className="flex items-center gap-2 text-ink-secondary">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Change proposal
                </div>
                <p className="mt-2 text-ink-muted">settings.py <span className="text-success">+ validated fallback</span></p>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-warning/25 bg-[rgba(210,153,34,0.06)] px-3 py-2.5">
                <span className="text-warning">Waiting for approval</span>
                <span className="inline-flex items-center gap-1 text-ink-muted"><Check className="h-3 w-3 text-success" aria-hidden="true" /> ask mode</span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted">
              <span>Human in the loop</span>
              <span>Local project</span>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-1 top-3 rounded-lg border border-accent/25 bg-panel/90 px-3 py-2 font-mono text-[10px] text-accent shadow-xl sm:right-0" aria-hidden="true">
            permission: ask
          </div>
        </div>
      </div>
    </section>
  );
}
