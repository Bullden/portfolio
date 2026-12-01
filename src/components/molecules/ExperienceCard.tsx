import { TechTag } from "@/components/molecules/TechTag";
import type { Experience } from "@/types/content";

export function ExperienceCard({ item }: { item: Experience }) {
  return (
    <article className="group relative grid gap-2 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50">
      {/* hover background, a bit wider than the card */}
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-[inset_0_1px_0_0_var(--line)]" />

      <p className="z-10 mt-1 mb-2 font-mono text-xs uppercase tracking-wide text-subtle sm:col-span-2">
        {item.period}
      </p>

      <div className="z-10 sm:col-span-6">
        <h3 className="font-medium leading-snug text-fg">
          {item.role} <span className="text-subtle">·</span>{" "}
          <span className="transition-colors group-hover:text-accent">{item.company}</span>
        </h3>
        <p className="mt-1 text-sm text-subtle">{item.product}</p>

        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
          {item.highlights.map((line) => (
            <li key={line} className="relative pl-4">
              <span className="absolute left-0 top-[0.6em] size-1 rounded-full bg-faint" />
              {line}
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {item.stack.map((tech) => (
            <li key={tech}>
              <TechTag tech={tech} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
