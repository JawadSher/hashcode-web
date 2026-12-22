import { Lock, ShieldAlert, Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltPanel } from "@/components/ui/tilt-panel";
import { SAFETY_CONTROLS } from "@/lib/constants";

export function SafetySection() {
  return (
    <section
      id="safety"
      className="border-t border-border-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Control & Safety"
              title="Built to keep you in command of every file and command."
              description="HashCode does not treat every action as automatically safe. Permissions, path checks, approvals, and backups are enforced in Python outside the prompt."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SAFETY_CONTROLS.map((control) => (
                <div
                  key={control.title}
                  className="card-lift flex flex-col gap-1.5 rounded-xl border border-border-subtle bg-surface p-5"
                >
                  <h3 className="text-sm font-medium text-ink">{control.title}</h3>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {control.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Product-style inline permission prompt mock */}
          <div className="lg:col-span-6 lg:mt-8">
            <TiltPanel maxTilt={4.5}>
              <div className="overflow-hidden rounded-xl border border-border-subtle bg-panel/95 shadow-[0_24px_55px_-24px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-between border-b border-border-subtle bg-surface px-4 py-2.5 font-mono text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5 text-warning">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Permission Gate · ask mode
                </span>
                <span>approval_manager</span>
              </div>

              <div className="p-5 font-mono text-xs leading-relaxed space-y-4">
                <div className="border-l-2 border-warning pl-3.5 space-y-1.5">
                  <p className="text-ink font-medium">replace_text</p>
                  <p className="text-ink-muted">
                    target: <span className="text-ink-secondary">src/app/settings.py</span>
                  </p>
                  <p className="text-ink-muted">
                    category: <span className="text-warning">write</span> · policy:{" "}
                    <span className="text-warning">ask</span>
                  </p>
                </div>

                <div className="rounded-md border border-border-subtle bg-canvas p-3 text-[11px] overflow-x-auto">
                  <p className="text-ink-muted mb-1">@@ -40,3 +40,3 @@</p>
                  <p className="text-danger">- timeout = int(raw[&quot;timeout&quot;])</p>
                  <p className="text-success">+ timeout = int(raw.get(&quot;timeout&quot;, DEFAULT_TIMEOUT))</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded border border-success/40 bg-[rgba(63,185,80,0.12)] px-2.5 py-1 text-[11px] text-success">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    [y] Approve once
                  </span>
                  <span className="rounded border border-border-subtle bg-surface px-2.5 py-1 text-[11px] text-ink-secondary">
                    [s] Allow this session
                  </span>
                  <span className="rounded border border-border-subtle bg-surface px-2.5 py-1 text-[11px] text-ink-secondary">
                    [n] Reject
                  </span>
                </div>

                <div className="flex items-center gap-2 border-t border-border-subtle pt-3 text-[11px] text-ink-muted">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Secret files (.env) and paths outside the project root are denied automatically.
                  </span>
                </div>
              </div>
            </div>
            </TiltPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
