import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TagProps {
  children: ReactNode;
  active?: boolean;
}

export function Tag({ children, active = false }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium leading-5 transition-colors",
        active ? "bg-accent text-background" : "bg-accent/10 text-accent",
      )}
    >
      {children}
    </span>
  );
}
