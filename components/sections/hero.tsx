import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-br from-[bg-panel] via-[bg-surface] to-[bg-panel] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(86,139,255,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="animate-hero-rise mb-6 flex flex-wrap items-center justify-center gap-2">
            <Badge tone="warning">
              <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" aria-hidden="true" />
              v{SITE.version} {SITE.statusLabel}
            </Badge>
            <Badge tone="neutral">Open Source · {SITE.license} License</Badge>
          </div>

          <h1 className="animate-hero-rise-delay-1 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px] leading-[1.08]">
            Your AI Software Engineer.
            <br />
            <span className="text-ink-secondary">Right in Your Terminal.</span>
          </h1>

          <p className="animate-hero-rise-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Understand codebases, investigate errors, and apply validated code changes
            with a LangGraph-powered agent that asks before modifying your files.
          </p>

          <div className="animate-hero-rise-delay-3 mt-8 flex flex-col w-full gap-3 sm:w-auto sm:flex-row sm:items-center">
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
      </div>
    </section>
  );
}
