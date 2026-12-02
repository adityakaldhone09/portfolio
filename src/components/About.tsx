import { aboutParagraphs } from "@/data/portfolio";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" label="01 / About" title="About Me">
      <div className="max-w-2xl space-y-4 text-base leading-relaxed text-fg-muted">
        {aboutParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
