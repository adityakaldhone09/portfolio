import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./Icons";
import { projects } from "@/data/portfolio";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" label="02 / Projects" title="Featured Projects">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className={`group flex flex-col rounded-lg border bg-surface p-6 transition-colors hover:border-border-strong ${
              project.featured
                ? "border-border"
                : "border-border/80"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] text-fg-subtle">
                    0{index + 1}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center rounded border border-accent/25 bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 text-base font-semibold tracking-tight text-fg">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-fg-muted">{project.tagline}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub repository`}
                  title="View source on GitHub"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-bg text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} live demo`}
                    title="View live demo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-bg text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-3 text-xs leading-relaxed text-fg-muted">
              <div>
                <span className="font-medium text-fg">Problem: </span>
                {project.problem}
              </div>
              <div>
                <span className="font-medium text-fg">Contribution: </span>
                {project.contribution}
              </div>
            </div>

            <div className="mt-auto pt-5">
              <div className="border-t border-border pt-3.5">
                <ul
                  aria-label={`${project.name} technologies`}
                  className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-fg-subtle"
                >
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
