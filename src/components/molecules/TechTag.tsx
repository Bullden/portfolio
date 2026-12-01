"use client";

import { Tag } from "@/components/atoms/Tag";
import { useTechFilter } from "@/hooks/useTechFilter";

export function TechTag({ tech }: { tech: string }) {
  const { activeTech, toggleTech } = useTechFilter();
  const isActive = activeTech === tech;

  return (
    <button
      type="button"
      onClick={() => toggleTech(tech)}
      aria-pressed={isActive}
      title={isActive ? "Clear filter" : `Show only roles with ${tech}`}
      className="rounded-full"
    >
      <Tag active={isActive}>{tech}</Tag>
    </button>
  );
}
