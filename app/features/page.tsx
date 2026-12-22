import type { Metadata } from "next";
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
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { OperatingModesSection } from "@/components/sections/operating-modes";
import { FEATURES, SAFETY_CONTROLS, SITE } from "@/lib/constants";
import type { FeatureItem } from "@/types";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Verified capabilities of HashCode: codebase understanding, error investigation, dynamic tool calling, permissions, targeted edits, and validation.",
};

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

export default function FeaturesPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="accent">Capabilities · v{SITE.version} {SITE.statusLabel}</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl leading-[1.1]">
            Designed around controlled investigation and safe edits.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Every feature below is implemented in the current HashCode Python runtime
            and tool registry—{SITE.registeredToolsCount} registered tools with{" "}
            {SITE.buildOfferedToolsCount} safe tools offered by default in Build mode.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <article
                key={feature.id}
                className="card-lift flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-panel text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {feature.tag}
                  </span>
                </div>
                <h2 className="text-xl font-medium tracking-[-0.015em] text-ink">
                  {feature.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>

        <section className="mt-16 rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
            Built-in safety layers
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            Tool calls and file edits are enforced in Python outside the prompt so
            model hints never bypass workspace rules.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_CONTROLS.map((control) => (
              <div
                key={control.title}
                className="rounded-lg border border-border-subtle bg-panel p-4"
              >
                <h3 className="text-sm font-medium text-ink">{control.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {control.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/how-it-works">See How It Works</ButtonLink>
            <ButtonLink href="/getting-started" variant="secondary">
              Get Started
            </ButtonLink>
          </div>
        </section>
      </div>

      <div className="mt-16">
        <OperatingModesSection />
      </div>
    </div>
  );
}
