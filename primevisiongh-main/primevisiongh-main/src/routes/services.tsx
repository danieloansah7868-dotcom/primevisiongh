import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SERVICES } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — PrimeVision" },
      {
        name: "description",
        content:
          "Building construction, architectural design, quantity surveying, project management, structural engineering and more — from Accra, Ghana.",
      },
      { property: "og:title", content: "Services — PrimeVision" },
      {
        property: "og:description",
        content: "Design, permits, construction and cost — carried by one team.",
      },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Services."
        subtitle="Design, permits, construction and cost — carried by one team from first sketch to handover."
      />

      <section className="pb-24 lg:pb-36">
        <div className="container-x">
          {SERVICES.map((s, i) => (
            <article
              key={s.slug}
              className="grid items-center gap-8 border-t border-border py-14 first:border-t-0 first:pt-2 lg:grid-cols-12 lg:gap-14 lg:py-20"
            >
              <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2")}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="block overflow-hidden bg-secondary"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={s.photo}
                    alt=""
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </Link>
              </div>

              <div
                className={cn(
                  "lg:col-span-6",
                  i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7",
                )}
              >
                <p className="font-display text-sm text-copper">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-3xl lg:text-4xl text-ink">{s.title}</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {s.blurb}
                </p>
                <ul className="mt-6 max-w-md space-y-2 text-sm text-muted-foreground">
                  {s.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="text-copper" aria-hidden="true">
                        —
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="mt-8 inline-flex min-h-[2.75rem] items-center text-sm text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
