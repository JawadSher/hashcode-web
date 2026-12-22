import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FOOTER_NAV } from "@/lib/navigation";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6 flex flex-col gap-4">
            <Link href="/" className="inline-flex w-fit transition-opacity hover:opacity-90" aria-label="HashCode home">
              <Image
                src="/brand/hashcode-logo.svg"
                alt="HashCode"
                width={216}
                height={44}
                className="h-10 sm:h-11 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              Terminal-first, open-source AI software engineer built with Python,
              LangGraph, Groq, and Tavily.
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {SITE.packageName} v{SITE.version} ({SITE.statusLabel}) · {SITE.license} License
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted mb-3">
              Product
            </h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_NAV.product.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted mb-3">
              Resources
            </h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_NAV.resources.map((item) => (
                <li key={item.href}>
                  {"external" in item && item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.copyrightYear} {SITE.name}. Released under the {SITE.license} License.</p>
          <p>Source code &amp; documentation maintained on GitHub.</p>
        </div>
      </div>
    </footer>
  );
}
