import { Fragment } from "react";
import { Label } from "@/components/atoms/Label";
import { SkillFilterLink } from "@/components/molecules/SkillFilterLink";
import type { SkillGroup } from "@/types/content";

interface SkillCardProps {
  group: SkillGroup;
  filterable: Set<string>;
}

export function SkillCard({ group, filterable }: SkillCardProps) {
  return (
    <div className="rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/30">
      <Label className="mb-3">{group.title}</Label>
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
