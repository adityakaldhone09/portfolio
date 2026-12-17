import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-fg sm:mb-10 sm:text-3xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
