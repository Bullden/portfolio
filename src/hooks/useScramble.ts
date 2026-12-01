"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./useMediaQuery";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/";

interface ScrambleOptions {
  duration?: number;
  playOnMount?: boolean;
}

// Text starts as random letters and turns into the real one, left to right
export function useScramble(
  text: string,
  { duration = 700, playOnMount = true }: ScrambleOptions = {},
) {
  const [output, setOutput] = useState(text);
  const frameRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const play = useCallback(() => {
    if (reducedMotion) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const revealed = Math.floor(progress * text.length);

      let next = "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        // keep spaces so words stay separate
        if (i < revealed || char === " ") {
          next += char;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setOutput(next);

      frameRef.current = progress < 1 ? requestAnimationFrame(tick) : null;
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [text, duration, reducedMotion]);

  useEffect(() => {
    if (playOnMount) play();
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [play, playOnMount]);

  return { output, play };
}
