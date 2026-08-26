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
    <section className="pt-36 lg:pt-52 pb-12 lg:pb-16">
      <div className="container-x">
        {eyebrow && <p className="text-[13px] text-copper mb-5">{eyebrow}</p>}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-xl text-base lg:text-lg leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
