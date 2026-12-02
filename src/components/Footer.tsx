import { siteConfig } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border py-8">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-6 text-xs text-fg-subtle sm:flex-row sm:items-center">
        <p>© 2026 {siteConfig.name}. Built with Next.js &amp; Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fg"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-fg"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
