import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        centered ? "items-center text-center max-w-2xl mx-auto" : "max-w-2xl",
        className
      )}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="text-[15px] leading-relaxed text-ink-secondary sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
