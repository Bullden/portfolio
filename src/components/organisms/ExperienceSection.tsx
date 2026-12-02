import { ExperienceCard } from "@/components/molecules/ExperienceCard";
import { FilterableItem } from "@/components/molecules/FilterableItem";
import { FilterStatus } from "@/components/molecules/FilterStatus";
import { Section } from "@/components/molecules/Section";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <FilterStatus items={experience} />

      {/* group/list: hover one card and the others fade */}
      <ul className="group/list space-y-12">
        {experience.map((item) => (
          <li key={item.company}>
            <FilterableItem stack={item.stack}>
              <ExperienceCard item={item} />
            </FilterableItem>
          </li>
        ))}
      </ul>
    </Section>
  );
}
