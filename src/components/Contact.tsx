import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { siteConfig } from "@/data/portfolio";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section
      id="contact"
      label="05 / Contact"
      title="Let's build something meaningful."
    >
      <div className="max-w-xl">
        <p className="text-base leading-relaxed text-fg-muted">
          I&apos;m always interested in connecting with developers, exploring new
          ideas, and working on challenging technology projects.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send an Email
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-subtle"
          >
            <GitHubIcon className="h-4 w-4 text-fg-muted" />
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-subtle"
          >
            <LinkedInIcon className="h-4 w-4 text-fg-muted" />
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 font-mono text-xs text-fg-subtle">
          Direct email:{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-fg-muted underline decoration-border underline-offset-4 transition-colors hover:text-fg"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </Section>
  );
}
