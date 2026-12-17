import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./Icons";
import { projects } from "@/data/portfolio";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold tracking-tight text-fg sm:text-xl">
                    {project.name}
                  </h3>
                  {project.featured && (
                    <span className="rounded border border-accent/25 bg-accent-soft px-1.5 py-0.5 text-[10px] font-medium text-accent">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-1.5 max-w-[38ch] text-sm leading-relaxed text-fg-muted">
                  {project.tagline}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub repository`}
                  title="View source on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg text-fg-muted transition-colors hover:border-border-strong hover:bg-surface-subtle hover:text-fg"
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg text-fg-muted transition-colors hover:border-border-strong hover:bg-surface-subtle hover:text-fg"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[13px] leading-relaxed text-fg-muted">
              <p>
                <span className="font-medium text-fg">Challenge: </span>
                {project.problem}
              </p>
              <p>
                <span className="font-medium text-fg">Contribution: </span>
                {project.contribution}
              </p>
            </div>

            <div className="mt-auto pt-5">
              <div className="border-t border-border pt-4">
                <ul
                  aria-label={`${project.name} technologies`}
                  className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-xs text-fg-subtle"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="after:ml-2.5 after:text-border-strong after:content-['/'] last:after:content-none"
                    >
                      {tech}
                    </li>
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
