import { ArrowDownRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { siteConfig } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15]">
            {siteConfig.headline}
          </h1>
          <p className="mt-2.5 text-lg font-medium tracking-tight text-fg-muted sm:text-xl">
            {siteConfig.supportingHeadline}
          </p>
          <p className="mt-5 text-base leading-relaxed text-fg-muted">
            {siteConfig.intro}
          </p>
        </div>

        <ul
          aria-label="Primary focus areas"
          className="mt-7 flex flex-wrap gap-2.5"
        >
          {siteConfig.focusAreas.map((area) => (
            <li
              key={area}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {area}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Explore My Work
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.resumePath}
            download={siteConfig.resumeDownloadName}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-subtle"
          >
            <Download className="h-4 w-4 text-fg-muted" aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border pt-6 text-xs text-fg-muted">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.email}
          </a>
        </div>
      </div>
    </section>
  );
}
