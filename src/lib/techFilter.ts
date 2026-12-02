import type { Experience } from "@/types/content";

export function countJobsWithTech(items: Experience[], tech: string) {
  let count = 0;
  for (const item of items) {
    if (item.stack.includes(tech)) count++;
  }
  return count;
}

// techs from all jobs, only these skills are clickable
export function getAllTechs(items: Experience[]) {
  return new Set(items.flatMap((item) => item.stack));
}
