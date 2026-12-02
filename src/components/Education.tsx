import { educationItems } from "@/data/portfolio";
import { Section } from "./Section";

export function Education() {
  return (
    <Section
      id="education"
      label="04 / Education"
      title="Education & Certifications"
    >
      <div className="space-y-8 border-l border-border pl-5 sm:pl-6">
        {educationItems.map((item) => (
          <div key={item.title} className="relative">
            <span
              className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full border border-accent bg-bg sm:-left-[29px]"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-base font-semibold tracking-tight text-fg">
                {item.title}
              </h3>
              <div className="flex items-center gap-3 font-mono text-xs text-fg-subtle">
                <span>{item.period}</span>
                {item.highlight && (
                  <span className="rounded border border-border bg-surface px-2 py-0.5 text-fg">
                    {item.highlight}
                  </span>
                )}
              </div>
            </div>
            <p className="mt-1 text-sm font-medium text-fg-muted">
              {item.institution}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-fg-muted">
              {item.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
