import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Tone = "neutral" | "accent" | "success" | "warning" | "danger";

const toneClasses: Record<Tone, string> = {
  neutral: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide bg-panel text-ink-secondary border-border-subtle",
  accent: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide bg-[rgba(86,139,255,0.12)] text-accent border-[rgba(86,139,255,0.30)] shadow-[0_0_8px_rgba(86,139,255,0.15)]",
  success: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide bg-[rgba(63,185,80,0.12)] text-success border-[rgba(63,185,80,0.28)]",
  warning: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide bg-[rgba(210,153,34,0.12)] text-warning border-[rgba(210,153,34,0.28)]",
  danger: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide bg-[rgba(248,81,73,0.12)] text-danger border-[rgba(248,81,73,0.28)]",
};

interface BadgeProps {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
