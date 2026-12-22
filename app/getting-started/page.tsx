import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/copy-button";
import { SITE, SOURCE_SETUP_COMMANDS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Getting Started",
  description:
    "Verified requirements, source-checkout setup commands, CLI command reference, and current release status for HashCode.",
};

const CLI_COMMANDS = [
  { command: "hashcode", purpose: "Start the interactive agent in the current directory" },
  { command: "hashcode --version", purpose: "Show the installed distribution version" },
  { command: "hashcode --help", purpose: "Show usage and available commands" },
  { command: "hashcode setup", purpose: "Guided hidden-input setup for GROQ_API_KEY and TAVILY_API_KEY" },
  { command: "hashcode update [VERSION]", purpose: "Update to latest or pin a published release from PyPI" },
  { command: "hashcode uninstall [--purge-config]", purpose: "Remove the uv tool environment (config preserved by default)" },
] as const;

export default function GettingStartedPage() {
  const steps = [
    {
      num: "01",
      title: "Clone the repository",
      description: "Check out the HashCode source repository locally.",
      command: SOURCE_SETUP_COMMANDS.clone,
    },
    {
      num: "02",
      title: "Install locked dependencies",
      description: "Uses uv and Python 3.14+ to create the isolated project environment.",
      command: SOURCE_SETUP_COMMANDS.sync,
    },
    {
      num: "03",
      title: "Configure API keys",
      description: "Create a project .env or run the guided setup (stores keys without printing them).",
      command: `${SOURCE_SETUP_COMMANDS.env}\n# or:\n${SOURCE_SETUP_COMMANDS.setup}`,
    },
    {
      num: "04",
      title: "Run HashCode",
      description: "Start the terminal interface through the uv project environment.",
      command: SOURCE_SETUP_COMMANDS.run,
    },
  ];

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="warning">v{SITE.version} {SITE.statusLabel} · Source Setup Verified</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl leading-[1.1]">
            Getting started with HashCode
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Follow the verified source-checkout workflow below to run HashCode locally
            with <code className="font-mono text-sm text-ink">uv</code>.
          </p>
        </div>

        {/* Status notice */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-warning/30 bg-[rgba(210,153,34,0.06)] p-5 text-sm leading-relaxed text-ink-secondary">
          <AlertTriangle className="h-5 w-5 shrink-0 text-warning mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium text-ink">Public installer &amp; PyPI release status</p>
            <p className="mt-1">
              HashCode includes <code className="font-mono text-xs text-ink">installer/install.ps1</code>{" "}
              and release workflows, but no public installer domain is hosted yet. The{" "}
              placeholder URL in the repository README is intentionally not presented as
              a live command here. Use the source-checkout setup below today.
            </p>
          </div>
        </div>

        {/* Requirements */}
        <section className="mt-12 rounded-xl border border-border-subtle bg-surface p-6">
          <h2 className="text-lg font-medium text-ink">Requirements</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-ink-secondary">
            {[
              "Python 3.14+ installed for your architecture",
              "uv package manager (astral-sh/uv)",
              "Groq API key (gsk_...) for LLM inference",
              "Tavily API key (tvly-...) for opt-in web research",
            ].map((req) => (
              <li key={req} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success mt-0.5" aria-hidden="true" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-xs text-ink-muted">
            Optional for C/C++ validation and formatting: gcc, g++, clang-format.
          </p>
        </section>

        {/* Step-by-step setup */}
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
            Source checkout setup
          </h2>

          {steps.map((step) => (
            <div
              key={step.num}
              className="overflow-hidden rounded-xl border border-border-subtle bg-surface"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-panel px-5 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-accent">
                    {step.num}
                  </span>
                  <h3 className="text-sm font-medium text-ink">{step.title}</h3>
                </div>
                <CopyButton value={step.command} label={`Copy ${step.title} command`} />
              </div>
              <div className="p-5 space-y-3">
                <p className="text-sm text-ink-secondary">{step.description}</p>
                <pre className="overflow-x-auto rounded-lg border border-border-subtle bg-canvas p-4 font-mono text-[12px] sm:text-[13px] text-ink">
                  <code>{step.command}</code>
                </pre>
              </div>
            </div>
          ))}
        </section>

        {/* CLI reference */}
        <section className="mt-14">
          <h2 className="inline-flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
            <Terminal className="h-5 w-5 text-accent" aria-hidden="true" />
            CLI command reference
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Available once installed as <code className="font-mono text-xs text-ink">hashcode-cli</code>{" "}
            or invoked via <code className="font-mono text-xs text-ink">uv run hashcode</code>.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-border-subtle bg-panel font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Command</th>
                  <th className="px-5 py-3 font-medium">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {CLI_COMMANDS.map((item) => (
                  <tr key={item.command}>
                    <td className="px-5 py-3.5 font-mono text-xs text-ink whitespace-nowrap">
                      {item.command}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{item.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
