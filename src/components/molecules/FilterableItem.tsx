"use client";

import type { ReactNode } from "react";
import { useTechFilter } from "@/hooks/useTechFilter";
import { cn } from "@/lib/cn";

interface FilterableItemProps {
  stack: string[];
  children: ReactNode;
}

// fade instead of removing, so the list doesn't jump
export function FilterableItem({ stack, children }: FilterableItemProps) {
  const { activeTech } = useTechFilter();
  const isHidden = activeTech !== null && !stack.includes(activeTech);

  return (
    <div
      className={cn(
        "transition-[opacity,filter] duration-300",
        isHidden && "pointer-events-none opacity-25 blur-[1px]",
      )}
    >
      {children}
    </div>
  );
}
