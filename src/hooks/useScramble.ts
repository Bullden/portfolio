import { useCallback, useEffect, useRef, useState } from "react";

const RANDOM_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/";
const ANIMATION_MS = 700;

// Text starts as random letters and turns into the real one, left to right
export function useScramble(text: string) {
  const [output, setOutput] = useState(text);
  const frameRef = useRef<number | null>(null);

  const play = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / ANIMATION_MS, 1);
      const revealed = Math.floor(progress * text.length);

      let next = "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        // keep spaces so words stay separate
        if (i < revealed || char === " ") {
          next = next + char;
        } else {
          next = next + RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
        }
      }
      setOutput(next);

      frameRef.current = progress < 1 ? requestAnimationFrame(tick) : null;
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    play();
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [play]);

  return { output, play };
}
