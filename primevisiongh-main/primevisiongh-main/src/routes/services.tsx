import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SERVICES } from "@/lib/site";
import { Building2, DraftingCompass, Calculator, ClipboardList, Hammer, Wrench, Sofa, Coins, ShieldCheck, ArrowRight } from "lucide-react";

const iconMap = { Building2, DraftingCompass, Calculator, ClipboardList, Hammer, Wrench, Sofa, Coins, ShieldCheck } as const;

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — PrimeVision Construction" },
      { name: "description", content: "Building construction, architectural design, quantity surveying, project management, structural engineering and more." },
      { property: "og:title", content: "Our Services" },
      { property: "og:description", content: "A complete construction service for residential, commercial and industrial projects." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title="A complete construction service, end to end." subtitle="From the first concept sketch to long-term maintenance — one team, one accountability." />
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group bg-card border border-border p-8 hover:border-gold hover:shadow-xl transition-all hover:-translate-y-1 block"
              >
                <div className="h-12 w-12 grid place-items-center bg-navy text-gold mb-6">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="font-display text-xl text-navy mb-2">{s.title}</h2>
                <p className="text-sm text-muted-foreground">{s.blurb}</p>
                <div className="mt-6 text-xs text-gold inline-flex items-center gap-2 font-semibold tracking-wider uppercase">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}