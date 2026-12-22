import { BookOpen, Scale } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-xl border border-border-subtle bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Open Source"
              title="Inspect every line, permission rule, and tool schema."
              description="HashCode is built in the open under the MIT License. Review the LangGraph workflow, permission engine, and architecture tests directly on GitHub."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={SITE.githubUrl} external>
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                View Repository
              </ButtonLink>
              <ButtonLink href="/docs" variant="secondary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Browse Docs
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="card-lift flex items-start gap-3 rounded-xl border border-border-subtle bg-panel p-4">
              <Scale className="h-4 w-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-ink">MIT License</h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Free to inspect, fork, modify, and contribute back.
                </p>
              </div>
            </div>
            <div className="card-lift flex items-start gap-3 rounded-xl border border-border-subtle bg-panel p-4">
              <BookOpen className="h-4 w-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-ink">Architecture Docs</h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Detailed design docs and extension guides inside <code className="font-mono">docs/architecture.md</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
