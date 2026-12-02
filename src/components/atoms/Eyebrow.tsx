import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps {
  as?: "p" | "h3";
  className?: string;
  children: ReactNode;
}

// small uppercase label above blocks
export function Eyebrow({ as: Tag = "p", className, children }: EyebrowProps) {
  return (
    <Tag className={cn("text-xs font-semibold tracking-widest text-subtle uppercase", className)}>
      {children}
    </Tag>
  );
}
