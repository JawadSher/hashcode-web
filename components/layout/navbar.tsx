"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PRIMARY_NAV } from "@/lib/navigation";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="inline-flex items-center shrink-0 rounded-sm"
          aria-label="HashCode home"
        >
          <Image
            src="/brand/hashcode-logo.svg"
            alt="HashCode"
            width={118}
            height={24}
            priority
            className="h-[22px] w-auto"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {PRIMARY_NAV.map((item) => {
            const active = !item.external && pathname === item.href;
            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-panel/60 hover:text-ink"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                </a>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm transition-colors",
                  active
                    ? "bg-panel text-ink font-medium"
                    : "text-ink-secondary hover:bg-panel/60 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <ButtonLink href="/getting-started" size="sm">
            Get Started
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-panel text-ink md:hidden cursor-pointer"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => {
              const active = !item.external && pathname === item.href;
              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm text-ink-secondary hover:bg-panel hover:text-ink"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  </a>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-panel text-ink font-medium"
                      : "text-ink-secondary hover:bg-panel hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-border-subtle">
              <ButtonLink
                href="/getting-started"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Get Started
              </ButtonLink>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
