import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// small uppercase label above blocks
export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn("text-xs font-semibold tracking-widest text-subtle uppercase", className)}>
      {children}
    </p>
  );
}
