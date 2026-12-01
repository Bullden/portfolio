import type { Experience } from "@/types/content";

export function usesTech(item: Experience, tech: string | null) {
  if (!tech) return true;
  return item.stack.includes(tech);
}

export function countByTech(items: Experience[], tech: string | null) {
  let count = 0;
  for (const item of items) {
    if (usesTech(item, tech)) count++;
  }
  return count;
}

// techs from all jobs, only these skills are clickable
export function collectTechs(items: Experience[]) {
  return new Set(items.flatMap((item) => item.stack));
}
