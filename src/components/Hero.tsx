import {
  ArrowDownRight,
  BrainCircuit,
  Download,
  Layers3,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { siteConfig } from "@/data/portfolio";

export function Hero() {
  const focusIcons = [BrainCircuit, Layers3, ShieldCheck];

  return (
    <section id="home" className="pb-16 pt-14 sm:pb-20 sm:pt-20">
      <div className="mx-auto grid max-w-4xl items-start gap-12 px-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(220px,0.8fr)] lg:gap-10">
        <div>
          <h1 className="max-w-[16ch] text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.035em] text-fg sm:text-5xl lg:text-[3.5rem]">
            {siteConfig.headline}
          </h1>
          <p className="mt-4 max-w-[32ch] text-xl font-medium leading-snug tracking-tight text-fg-muted sm:text-2xl">
            {siteConfig.supportingHeadline}
          </p>
          <p className="mt-5 max-w-[62ch] text-base leading-7 text-fg-muted">
            {siteConfig.intro}
          </p>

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

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-6 text-xs text-fg-muted">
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

        <aside className="border-t border-border pt-6 lg:mt-2 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-1">
          <h2 className="text-sm font-semibold text-fg">Areas I work in</h2>
          <ul
            aria-label="Primary focus areas"
            className="mt-4 divide-y divide-border"
          >
            {siteConfig.focusAreas.map((area, index) => {
              const Icon = focusIcons[index];
              return (
                <li
                  key={area}
                  className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                >
                  {Icon && (
                    <Icon
                      className="h-[18px] w-[18px] shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-sm leading-snug text-fg-muted">{area}</span>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}
