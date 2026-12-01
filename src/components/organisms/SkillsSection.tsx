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

      <dl className="mt-10 grid gap-6 text-sm sm:grid-cols-2">
        <div>
          <dt className="mb-2 text-xs font-semibold uppercase tracking-widest text-subtle">
            Education
          </dt>
          <dd className="text-fg/85">{education.degree}</dd>
          <dd className="mt-1 text-subtle">
            {education.school}, {education.period}
          </dd>
        </div>
        <div>
          <dt className="mb-2 text-xs font-semibold uppercase tracking-widest text-subtle">
            Languages
          </dt>
          {languages.map((lang) => (
            <dd key={lang} className="text-fg/85">
              {lang}
            </dd>
          ))}
        </div>
      </dl>
    </Section>
  );
}
