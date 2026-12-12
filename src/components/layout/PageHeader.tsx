import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy pb-14 pt-14 md:pb-20 md:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_-10%,rgba(197,160,89,0.16),transparent_55%)]"
      />
      <div className="container-shell relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-xl mt-4 max-w-3xl text-white">{title}</h1>
        {description && (
          <p className="mt-5 max-w-xl text-sm leading-[1.75] text-white/65 md:text-base">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
