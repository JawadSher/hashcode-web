import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/copy-button";
import { SOURCE_SETUP_COMMANDS } from "@/lib/constants";

export function InstallationSection() {
  const fullSetup = [
    SOURCE_SETUP_COMMANDS.clone,
    SOURCE_SETUP_COMMANDS.sync,
    SOURCE_SETUP_COMMANDS.env,
    SOURCE_SETUP_COMMANDS.setup,
    SOURCE_SETUP_COMMANDS.run,
  ].join("\n\n");

  return (
    <section
      id="install"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Installation"
            title="Start from source today. Hosted installer coming later."
            description="HashCode is currently v0.1.0 Alpha. The verified setup path runs from a local Git checkout using uv and Python 3.14+."
          />
          <Link
            href="/getting-started"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover whitespace-nowrap shrink-0"
          >
            Full setup guide
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Verified Source Setup */}
          <div className="lg:col-span-7 overflow-hidden card-glass rounded-xl border border-border-subtle bg-panel">
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Badge tone="success">Available now</Badge>
                <span className="font-mono text-xs text-ink-secondary">
                  Source checkout (uv)
                </span>
              </div>
              <CopyButton value={fullSetup} label="Copy source setup commands" />
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed text-ink-secondary">
              <code>
                <span className="text-ink-muted"># 1. Clone and install locked dependencies</span>
                {"\n"}
                <span className="text-ink">{SOURCE_SETUP_COMMANDS.clone}</span>
                {"\n"}
                <span className="text-ink">{SOURCE_SETUP_COMMANDS.sync}</span>
                {"\n\n"}
                <span className="text-ink-muted"># 2. Configure Groq and Tavily API keys</span>
                {"\n"}
                <span className="text-ink">{SOURCE_SETUP_COMMANDS.env}</span>
                {"\n"}
                <span className="text-ink-muted"># or use the guided hidden-input setup:</span>
                {"\n"}
                <span className="text-ink">{SOURCE_SETUP_COMMANDS.setup}</span>
                {"\n\n"}
                <span className="text-ink-muted"># 3. Launch HashCode</span>
                {"\n"}
                <span className="text-ink">{SOURCE_SETUP_COMMANDS.run}</span>
              </code>
            </pre>
          </div>

          {/* Honest status of hosted installer & PyPI */}
          <div className="lg:col-span-5 flex flex-col gap-4 rounded-xl border border-border-subtle bg-surface p-6">
            <div className="flex items-center gap-2">
              <Badge tone="warning">Planned / Not Yet Hosted</Badge>
            </div>
            <h3 className="text-lg font-medium text-ink">
              Windows One-Command Installer
            </h3>
            <p className="text-sm leading-relaxed text-ink-secondary">
              The repository includes <code className="font-mono text-xs text-ink">installer/install.ps1</code>{" "}
              and GitHub Actions release workflows, but no public installer domain or
              PyPI release is currently live from this repository.
            </p>
            <div className="flex items-start gap-2.5 rounded-lg border border-warning/30 bg-[rgba(210,153,34,0.06)] p-3.5 text-xs leading-relaxed text-ink-secondary">
              <AlertTriangle className="h-4 w-4 shrink-0 text-warning mt-0.5" aria-hidden="true" />
              <span>
                The placeholder installer URL inside the README is intentionally
                omitted here so you never run an unverified remote script.
              </span>
            </div>
            <div className="mt-auto border-t border-border-subtle pt-4 font-mono text-xs text-ink-muted">
              Requires Python 3.14+, uv, a Groq API key, and a Tavily API key.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
