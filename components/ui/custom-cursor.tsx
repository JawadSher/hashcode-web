"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!cursor || !finePointer.matches || reducedMotion.matches) return;

    let frameId: number | null = null;
    let pointerX = 0;
    let pointerY = 0;

    const commitPosition = () => {
      frameId = null;
      cursor.style.setProperty("--pointer-x", `${pointerX}px`);
      cursor.style.setProperty("--pointer-y", `${pointerY}px`);
      cursor.classList.add("is-visible");
      document.documentElement.classList.add("custom-cursor-ready");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frameId === null) frameId = window.requestAnimationFrame(commitPosition);
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      cursor.classList.toggle(
        "is-interactive",
        Boolean(target.closest("a, button, [role='tab'], [role='button']"))
      );
      cursor.classList.toggle(
        "is-text-entry",
        Boolean(target.closest("input, textarea, select, [contenteditable='true']"))
      );
    };

    const handlePointerLeave = () => cursor.classList.remove("is-visible");
    const handlePointerDown = () => cursor.classList.add("is-pressed");
    const handlePointerUp = () => cursor.classList.remove("is-pressed");

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointerup", handlePointerUp);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.classList.remove("custom-cursor-ready");
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <span ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <svg viewBox="0 0 24 32" focusable="false">
        <path d="M2 1.5v25l6.6-6.1 4.1 9.1 4-1.8-4-9.1 9.2-.3L2 1.5Z" />
      </svg>
    </span>
  );
}
