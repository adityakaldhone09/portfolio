import { skillCategories } from "@/data/portfolio";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="03 / Skills" title="Technical Skills">
      <div className="divide-y divide-border rounded-lg border border-border bg-surface">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-8"
          >
            <h3 className="shrink-0 text-sm font-medium text-fg sm:w-52">
              {group.category}
            </h3>
            <p className="text-sm leading-relaxed text-fg-muted">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
