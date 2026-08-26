import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SERVICES, SITE } from "@/lib/site";
import { ArrowRight, Phone } from "lucide-react";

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
      return {
        meta: [
          { title: "Service not found — PrimeVision" },
          { name: "robots", content: "noindex" },
        ],
      };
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
      <PageHero
        eyebrow="Service"
        title="Service not found"
        subtitle="The service you're looking for doesn't exist."
      />
      <section className="py-20">
        <div className="container-x">
          <Link
            to="/services"
            className="text-navy font-semibold inline-flex items-center gap-2 hover:text-gold"
          >
            <ArrowRight className="h-4 w-4 rotate-180" /> Back to all services
          </Link>
        </div>
      </section>
    </>
  );
}

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Services" title={service.title} subtitle={service.tagline} />

      <section className="py-16 lg:py-24">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl">{service.intro}</p>

            <h2 className="font-display text-2xl lg:text-3xl mt-14 mb-6">What we deliver</h2>
            <ul className="border-t border-border">
              {service.highlights.map((h: string) => (
                <li key={h} className="py-3.5 border-b border-border text-[15px]">
                  {h}
                </li>
              ))}
            </ul>

            <h2 className="font-display text-2xl lg:text-3xl mt-14 mb-6">How we work</h2>
            <ol className="space-y-4">
              {service.process.map((step: string, i: number) => (
                <li key={step} className="flex gap-5 items-start">
                  <span className="font-display text-xl text-muted-foreground w-10 flex-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-0.5 text-sm lg:text-base">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-navy text-white p-8 sticky top-28">
              <h3 className="font-display text-2xl mb-3">Ready to start?</h3>
              <p className="text-sm text-white/70 mb-6 leading-relaxed">
                Tell us about your site. We reply within one working day.
              </p>
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white text-navy px-5 py-3.5 text-sm font-medium w-full hover:bg-white/85 transition-colors"
              >
                Request a quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="mt-3 inline-flex items-center justify-center gap-2 border border-white/30 px-5 py-3.5 text-sm font-medium text-white w-full hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-stone-deep border-t border-border">
        <div className="container-x">
          <h2 className="font-display text-2xl lg:text-3xl mb-10">Other services</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group block border-t border-border pt-6"
              >
                <h3 className="font-display text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-8 decoration-border group-hover:decoration-gold transition-colors">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
