import {
  Bug,
  CheckCircle2,
  Compass,
  FileDiff,
  History,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { FEATURES } from "@/lib/constants";
import type { FeatureItem } from "@/types";

const iconMap: Record<FeatureItem["icon"], typeof Compass> = {
  compass: Compass,
  bug: Bug,
  wrench: Wrench,
  "shield-check": ShieldCheck,
  "file-diff": FileDiff,
  "check-circle": CheckCircle2,
  layers: Layers,
  history: History,
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Engineered for real debugging, not blind code generation."
          description="Every capability below is verified directly against the HashCode Python runtime and tool registry."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <article
                key={feature.id}
                className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong hover:bg-panel/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-panel text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="text-[16px] font-medium tracking-[-0.01em] text-ink">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
