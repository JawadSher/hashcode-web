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
  const [activeLocation, setActiveLocation] = useState<{
    pathname: string;
    sectionId: string | null;
  }>({ pathname: "/", sectionId: null });
  const activeSection = activeLocation.pathname === pathname
    ? activeLocation.sectionId
    : null;

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = PRIMARY_NAV.flatMap((item) => {
      if (!item.sectionId) return [];
      const section = document.getElementById(item.sectionId);
      return section ? [{ id: item.sectionId, element: section }] : [];
    });
    let frameId: number | null = null;

    const updateActiveSection = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        const activationLine = Math.min(window.innerHeight * 0.42, 280);
        let currentSection: string | null = null;

        for (const section of sections) {
          if (section.element.getBoundingClientRect().top <= activationLine) {
            currentSection = section.id;
          }
        }

        setActiveLocation((previous) =>
          previous.pathname === pathname && previous.sectionId === currentSection
            ? previous
            : { pathname, sectionId: currentSection }
        );
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [pathname]);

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
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border-subtle/90 bg-canvas/80 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.85)] backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4 sm:px-5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="inline-flex items-center shrink-0 rounded-sm transition-opacity hover:opacity-90"
            aria-label="HashCode home"
          >
            <Image
              src="/brand/hashcode-logo.svg"
              alt="HashCode"
              width={126}
              height={26}
              priority
              className="h-[22px] w-auto"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-border-subtle/80 bg-surface/80 p-1"
          >
            {PRIMARY_NAV.map((item) => {
              const active = !item.external && (pathname === "/"
                ? item.href === "/"
                  ? activeSection === null
                  : item.sectionId === activeSection
                : pathname === item.href);
              const href = pathname === "/" && item.sectionId
                ? `/#${item.sectionId}`
                : item.href;
              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-panel/80 hover:text-ink"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  </a>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={href}
                  aria-current={active ? (pathname === "/" && item.sectionId ? "location" : "page") : undefined}
                  onClick={() => {
                    if (item.sectionId) {
                      setActiveLocation({ pathname, sectionId: item.sectionId });
                    }
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-all duration-150",
                    active
                      ? "bg-panel text-ink font-medium border border-border-strong/80 shadow-sm"
                      : "border border-transparent text-ink-secondary hover:bg-panel/60 hover:text-ink"
                  )}
                >
                  {active ? (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <ButtonLink href="/getting-started" size="sm" className="rounded-full px-4">
              Get Started
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-panel text-ink transition-colors hover:border-border-strong lg:hidden cursor-pointer"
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
            className="border-t border-border-subtle bg-surface/95 px-4 py-4 rounded-b-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = !item.external && (pathname === "/"
                  ? item.href === "/"
                    ? activeSection === null
                    : item.sectionId === activeSection
                  : pathname === item.href);
                const href = pathname === "/" && item.sectionId
                  ? `/#${item.sectionId}`
                  : item.href;
                if (item.external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink-secondary hover:bg-panel hover:text-ink"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={href}
                    aria-current={active ? (pathname === "/" && item.sectionId ? "location" : "page") : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "bg-panel text-ink font-medium border border-border-subtle"
                        : "text-ink-secondary hover:bg-panel hover:text-ink"
                    )}
                  >
                    {active ? (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 pt-3 border-t border-border-subtle">
                <ButtonLink
                  href="/getting-started"
                  className="w-full rounded-lg"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </ButtonLink>
              </div>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
