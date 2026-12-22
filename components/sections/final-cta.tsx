import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export function FinalCta() {
  return (
    <section className="border-t border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl leading-[1.15]">
          Build with more confidence.
          <br />
          <span className="text-ink-secondary">Let HashCode handle the investigation.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-secondary sm:text-base">
          Explore the source code, inspect the permission engine, or run the Alpha
          locally in your terminal.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/getting-started" size="lg">
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={SITE.githubUrl} external variant="secondary" size="lg">
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            Explore on GitHub
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
