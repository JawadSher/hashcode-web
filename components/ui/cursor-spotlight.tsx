"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    const orbit = orbitRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouch) {
      el.style.opacity = "0";
      return;
    }

    let rafId: number | null = null;
    let nextX = -999;
    let nextY = -999;

    const commit = () => {
      rafId = null;
      document.documentElement.style.setProperty("--cursor-x", `${nextX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${nextY}px`);
      el.style.opacity = "1";
    };

    const handleMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const handleLeave = () => {
      el.style.opacity = "0";
    };

    const handleEnterInteractive = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a, button, [role='tab']")) {
        orbit?.classList.add("cursor-engaged");
      }
    };

    const handleLeaveInteractive = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a, button, [role='tab']")) {
        orbit?.classList.remove("cursor-engaged");
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerover", handleEnterInteractive);
    document.addEventListener("pointerout", handleLeaveInteractive);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerover", handleEnterInteractive);
      document.removeEventListener("pointerout", handleLeaveInteractive);
      orbit?.classList.remove("cursor-engaged");
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="cursor-spotlight pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-300"
      />
      <span ref={orbitRef} aria-hidden="true" className="cursor-orbit" />
    </>
  );
}
