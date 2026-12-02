import { ExperienceCard } from "@/components/molecules/ExperienceCard";
import { FilterItem } from "@/components/molecules/FilterItem";
import { FilterBar } from "@/components/molecules/FilterBar";
import { Section } from "@/components/molecules/Section";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <FilterBar items={experience} />

      {/* group/list: hover one card and the others fade */}
      <ul className="group/list space-y-12">
        {experience.map((item) => (
          <li key={item.company}>
            <FilterItem stack={item.stack}>
              <ExperienceCard item={item} />
            </FilterItem>
          </li>
        ))}
      </ul>
    </Section>
  );
}
