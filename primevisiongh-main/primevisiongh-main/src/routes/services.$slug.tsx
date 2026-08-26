import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SERVICES, SITE } from "@/lib/site";
import { Building2, DraftingCompass, Calculator, ClipboardList, Hammer, Wrench, Sofa, Coins, ShieldCheck, ArrowRight, CheckCircle2, Phone } from "lucide-react";

const iconMap = { Building2, DraftingCompass, Calculator, ClipboardList, Hammer, Wrench, Sofa, Coins, ShieldCheck } as const;

function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found — PrimeVision" }, { name: "robots", content: "noindex" }] };
    }
    const { service } = loaderData;
    const title = `${service.title} — PrimeVision Construction`;
    return {
      meta: [
        { title },
        { name: "description", content: service.blurb },
        { property: "og:title", content: service.title },
        { property: "og:description", content: service.blurb },
      ],
      links: [{ rel: "canonical", href: `/services/${service.slug}` }],
    };
  },
  component: ServiceDetail,
  notFoundComponent: ServiceNotFound,
});

function ServiceNotFound() {
  return (
    <>
      <PageHero eyebrow="Service" title="Service not found" subtitle="The service you're looking for doesn't exist." />
      <section className="py-20">
        <div className="container-x">
          <Link to="/services" className="text-navy font-semibold inline-flex items-center gap-2 hover:text-gold">
            <ArrowRight className="h-4 w-4 rotate-180" /> Back to all services
          </Link>
        </div>
      </section>
    </>
  );
}

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const Icon = iconMap[service.icon as keyof typeof iconMap];
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Our services" title={service.title} subtitle={service.tagline} />

      <section className="py-16 lg:py-24">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="h-14 w-14 grid place-items-center bg-navy text-gold mb-8">
              <Icon className="h-7 w-7" />
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">{service.intro}</p>

            <h2 className="font-display text-2xl lg:text-3xl text-navy mt-14 mb-6">What we deliver</h2>
            <ul className="space-y-3.5">
              {service.highlights.map((h: string) => (
                <li key={h} className="flex gap-3 text-sm lg:text-base">
                  <CheckCircle2 className="h-5 w-5 text-gold flex-none mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h2 className="font-display text-2xl lg:text-3xl text-navy mt-14 mb-6">How we work</h2>
            <ol className="space-y-4">
              {service.process.map((step: string, i: number) => (
                <li key={step} className="flex gap-5 items-start">
                  <span className="font-display text-2xl text-gold w-10 flex-none">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pt-1 text-sm lg:text-base">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-navy text-white p-8 sticky top-24">
              <h3 className="font-display text-2xl mb-3">Ready to start?</h3>
              <p className="text-sm text-white/75 mb-6">Get a free consultation and quotation for your {service.title.toLowerCase()} project.</p>
              <Link to="/quote" className="inline-flex items-center gap-2 bg-gold text-navy px-5 py-3 text-sm font-semibold w-full justify-center hover:bg-gold-soft transition-colors">
                Request a quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="mt-3 inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-white w-full justify-center hover:bg-white/10">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container-x">
          <h2 className="font-display text-2xl lg:text-3xl text-navy mb-8">Other services</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => {
              const OIcon = iconMap[s.icon as keyof typeof iconMap];
              return (
                <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group bg-card border border-border p-7 hover:border-gold hover:shadow-xl transition-all hover:-translate-y-1 block">
                  <OIcon className="h-8 w-8 text-gold mb-4" />
                  <h3 className="font-display text-lg text-navy mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.blurb}</p>
                  <div className="mt-4 text-xs text-gold inline-flex items-center gap-2 font-semibold tracking-wider uppercase">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}