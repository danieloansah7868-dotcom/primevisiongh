import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-stone-deep text-foreground pt-36 lg:pt-44 pb-14 lg:pb-20 border-b border-border">
      <div className="container-x">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="font-display text-4xl lg:text-6xl font-medium leading-[1.08] max-w-3xl text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
