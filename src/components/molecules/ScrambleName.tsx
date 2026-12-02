"use client";

import { useScramble } from "@/hooks/useScramble";

export function ScrambleName({ text }: { text: string }) {
  const { output, play } = useScramble(text);

  return (
    <h1
      onMouseEnter={play}
      className="cursor-default text-4xl font-bold tracking-tight text-fg sm:text-5xl"
    >
      {output}
    </h1>
  );
}
