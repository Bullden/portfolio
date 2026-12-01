import { Fragment } from "react";
import { SkillFilterLink } from "@/components/molecules/SkillFilterLink";
import type { SkillGroup } from "@/types/content";

interface SkillCardProps {
  group: SkillGroup;
  filterable: Set<string>;
}

export function SkillCard({ group, filterable }: SkillCardProps) {
  return (
    <div className="rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/30">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-subtle">
        {group.title}
      </h3>
      <p className="text-sm leading-relaxed text-fg/85">
        {group.items.map((skill, i) => (
          <Fragment key={skill}>
            {i > 0 && <span className="text-faint"> · </span>}
            {filterable.has(skill) ? <SkillFilterLink tech={skill} /> : skill}
          </Fragment>
        ))}
      </p>
    </div>
  );
}
