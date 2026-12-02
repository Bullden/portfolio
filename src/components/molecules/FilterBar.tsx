"use client";

import { LuX } from "react-icons/lu";
import { InfoBox } from "@/components/atoms/InfoBox";
import { useTechFilter } from "@/hooks/useTechFilter";
import { countJobsWithTech } from "@/lib/techFilter";
import type { Experience } from "@/types/content";

export function FilterBar({ items }: { items: Experience[] }) {
  const { activeTech, setTech } = useTechFilter();

  if (!activeTech) {
    return <p className="mb-8 text-xs text-subtle">Tip: click any tech tag to filter roles.</p>;
  }

  const count = countJobsWithTech(items, activeTech);

  return (
    <InfoBox className="mb-8 flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
      <span className="text-muted">
        <span className="text-fg">{count}</span> of {items.length} roles with{" "}
        <span className="font-medium text-accent">{activeTech}</span>
      </span>
      <button
        type="button"
        onClick={() => setTech(null)}
        className="flex items-center gap-1 text-xs text-subtle transition-colors hover:text-fg"
      >
        Clear
        <LuX className="size-3.5" />
      </button>
    </InfoBox>
  );
}
