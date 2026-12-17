import { skillCategories } from "@/data/portfolio";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="divide-y divide-border rounded-lg border border-border bg-surface">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-8 sm:py-5"
          >
            <h3 className="shrink-0 text-sm font-semibold text-fg sm:w-52">
              {group.category}
            </h3>
            <p className="text-sm leading-relaxed text-fg-muted sm:max-w-3xl">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
