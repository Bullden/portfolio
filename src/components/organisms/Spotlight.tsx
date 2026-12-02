"use client";

import { useEffect, useRef } from "react";

// Glow under the mouse. CSS vars instead of state, so no re-renders
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    if (!glow) return;

    const onMove = (event: MouseEvent) => {
      glow.style.setProperty("--x", `${event.clientX}px`);
      glow.style.setProperty("--y", `${event.clientY}px`);
      glow.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="spotlight pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-500"
    />
  );
}
