"use client";

import { useTechFilter } from "@/hooks/useTechFilter";

// click = filter jobs by this skill and scroll to them
export function SkillFilterLink({ tech }: { tech: string }) {
  const { setTech } = useTechFilter();

  const handleClick = () => {
    setTech(tech);
    document.getElementById("experience")?.scrollIntoView();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={`See where I used ${tech}`}
      className="underline decoration-faint decoration-dotted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
    >
      {tech}
    </button>
  );
}
