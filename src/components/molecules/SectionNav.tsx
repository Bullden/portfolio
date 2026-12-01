"use client";

import { sectionIds, sections } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

export function SectionNav() {
  const activeId = useActiveSection(sectionIds);

  return (
    <nav aria-label="In-page navigation" className="hidden lg:block">
      <ul className="mt-14 w-max space-y-1">
        {sections.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-4 py-2.5"
              >
                <span
                  className={cn(
                    "h-px bg-faint transition-all duration-300 group-hover:w-16 group-hover:bg-fg",
                    isActive ? "w-16 bg-fg" : "w-8",
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-widest transition-colors group-hover:text-fg",
                    isActive ? "text-fg" : "text-subtle",
                  )}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
