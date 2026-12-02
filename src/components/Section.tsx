import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
            {label}
          </p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
