"use client";

import { useEffect } from "react";

export function RevealOnScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const revealTargets = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
          revealTargets.delete(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    const observeSections = (root: ParentNode) => {
      root.querySelectorAll("main section:not(.hero-section)").forEach((section) => {
        if (revealTargets.has(section)) return;
        revealTargets.add(section);
        observer.observe(section);
      });
    };

    observeSections(document);
    document.documentElement.classList.add("motion-ready");

    const main = document.querySelector("main");
    const mutationObserver = main
      ? new MutationObserver(() => observeSections(main))
      : null;
    if (main && mutationObserver) {
      mutationObserver.observe(main, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
