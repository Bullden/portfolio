import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Section } from "@/components/molecules/Section";
import { SkillCard } from "@/components/molecules/SkillCard";
import { experience } from "@/content/experience";
import { education, languages, skillGroups } from "@/content/skills";
import { collectTechs } from "@/lib/techFilter";

const filterable = collectTechs(experience);

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-3 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <SkillCard key={group.title} group={group} filterable={filterable} />
        ))}
      </div>

      <div className="mt-10 grid gap-6 text-sm sm:grid-cols-2">
        <div>
          <Eyebrow className="mb-2">Education</Eyebrow>
          <div className="text-fg/85">{education.degree}</div>
          <div className="mt-1 text-subtle">
            {education.school}, {education.period}
          </div>
        </div>
        <div>
          <Eyebrow className="mb-2">Languages</Eyebrow>
          {languages.map((lang) => (
            <div key={lang} className="text-fg/85">
              {lang}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
