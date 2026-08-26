import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SERVICES, SITE } from "@/lib/site";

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
    const title = `${service.title} — PrimeVision`;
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
      <section className="pb-24">
        <div className="container-x">
          <Link
            to="/services"
            className="inline-flex min-h-[2.75rem] items-center text-sm text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
          >
            Back to all services
          </Link>
        </div>
      </section>
    </>
  );
}

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero eyebrow="Services" title={service.title} subtitle={service.tagline} />

      <section className="pb-10">
        <div className="container-x">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-secondary">
            <img
              src={service.photo}
              alt={service.title}
              width={1600}
              height={700}
              className="img-fade absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="max-w-xl text-lg lg:text-xl leading-relaxed text-ink/90">
              {service.intro}
            </p>

            <h2 className="mt-14 font-display text-2xl lg:text-3xl text-ink">What we deliver</h2>
            <ul className="mt-6 border-t border-border">
              {service.highlights.map((h: string) => (
                <li key={h} className="flex gap-4 border-b border-border py-4 text-sm lg:text-base">
                  <span className="text-copper" aria-hidden="true">
                    —
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-14 font-display text-2xl lg:text-3xl text-ink">How we work</h2>
            <ol className="mt-6">
              {service.process.map((step: string, i: number) => (
                <li
                  key={step}
                  className="flex items-baseline gap-6 border-b border-border py-4 last:border-b-0"
                >
                  <span className="font-display text-sm text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm lg:text-base">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <h3 className="font-display text-xl text-ink">Start a project</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Tell us about your site and what you plan to build. We reply within one working day.
              </p>
              <Link
                to="/quote"
                className="mt-6 inline-flex min-h-[3rem] items-center bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Request a quote
              </Link>
              <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
                <p>
                  <a
                    href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                    className="text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                  >
                    Call {SITE.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`${SITE.whatsappLink}?text=${encodeURIComponent("Hello PrimeVision, I'd like to discuss a project.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                  >
                    WhatsApp {SITE.whatsapp}
                  </a>
                </p>
                <p className="text-muted-foreground">{SITE.address}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border py-14 lg:py-20">
        <div className="container-x">
          <h2 className="text-[13px] text-copper">Other services</h2>
          <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex items-baseline gap-4 border-b border-border py-3"
              >
                <span className="text-xs text-muted-foreground">
                  {String(SERVICES.indexOf(s) + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-ink group-hover:text-copper transition-colors">
                  {s.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
