import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative bg-navy text-white pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="container-x relative">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-gold text-xs tracking-[0.25em] uppercase font-semibold mb-4">
            <span className="gold-rule" /> {eyebrow}
          </span>
        )}
        <h1 className="font-display text-4xl lg:text-6xl font-semibold leading-tight max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-5 text-white/75 max-w-2xl text-base lg:text-lg">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}