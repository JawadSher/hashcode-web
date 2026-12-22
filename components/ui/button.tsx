import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink text-canvas hover:bg-white border border-ink/10 font-medium",
  secondary:
    "bg-panel text-ink border border-border-subtle hover:border-border-strong hover:bg-panel-hover font-medium",
  ghost:
    "bg-transparent text-ink-secondary hover:text-ink hover:bg-panel/70 border border-transparent",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-xs rounded-md gap-1.5",
  md: "h-10 px-4 text-sm rounded-md gap-2",
  lg: "h-11 px-5 text-sm rounded-md gap-2",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

interface ButtonLinkProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

export function ButtonLink({
  href,
  external = false,
  variant = "primary",
  size = "md",
  className,
  onClick,
  children,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  );
}
