import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, FileCode2, GitBranch, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Structured index of real HashCode documentation maintained in the GitHub repository.",
};

const DOC_LINKS = [
  {
    title: "README & Overview",
    path: "README.md",
    href: `${SITE.githubUrl}/blob/main/README.md`,
    description:
      "Complete project overview, highlights, configuration precedence, Windows CLI commands, and interactive usage guide.",
    icon: BookOpen,
  },
  {
    title: "Architecture Reference",
    path: "docs/architecture.md",
    href: `${SITE.githubUrl}/blob/main/docs/architecture.md`,
    description:
      "Diagrams, LangGraph state lifecycle, tool registry schema, native tool calling, permission engine, and extension guides.",
    icon: FileCode2,
  },
  {
    title: "Architecture Assessment",
    path: "docs/architecture-assessment.md",
    href: `${SITE.githubUrl}/blob/main/docs/architecture-assessment.md`,
    description:
      "Historical source-code audit documenting verified modules, safety boundaries, and upgrade milestones.",
    icon: Shield,
  },
  {
    title: "GitHub Repository & Issues",
    path: "JawadSher/HashCode",
    href: SITE.issuesUrl,
    description:
      "Browse source code, CI workflows, release packaging scripts, and open or track issues.",
    icon: GitBranch,
  },
] as const;

export default function DocsPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="neutral">Documentation Hub</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl leading-[1.1]">
            Source-of-truth documentation on GitHub.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Rather than duplicating Markdown docs that can drift out of sync with an
            active Alpha repository, this page links directly to the canonical docs
            maintained alongside HashCode&apos;s source code.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {DOC_LINKS.map((doc) => {
            const Icon = doc.icon;
            return (
              <a
                key={doc.href}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong hover:bg-panel"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-panel text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-colors group-hover:text-ink"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="text-lg font-medium text-ink">{doc.title}</h2>
                <p className="font-mono text-xs text-accent">{doc.path}</p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {doc.description}
                </p>
              </a>
            );
          })}
        </div>

        <div className="mt-12 rounded-xl border border-border-subtle bg-surface p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-medium text-ink">Looking for setup steps?</h2>
            <p className="text-sm text-ink-secondary mt-1">
              Check the verified local checkout commands and requirements on the Getting Started page.
            </p>
          </div>
          <ButtonLink href="/getting-started" variant="secondary">
            Go to Getting Started
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
