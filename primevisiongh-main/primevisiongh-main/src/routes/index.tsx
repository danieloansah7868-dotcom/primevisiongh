import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroAsset from "@/assets/portfolio/IMG_0233.jpeg.asset.json";
import heroFallback from "@/assets/hero-construction.jpg";
import { SITE, STATS, SERVICES, FEATURED_PROJECTS, PARTNERS } from "@/lib/site";

function onHeroError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src !== heroFallback) {
    img.src = heroFallback;
    img.onerror = null;
  }
}

const FEATURED_SERVICE_SLUGS = [
  "building-construction",
  "architectural-design",
  "quantity-surveying",
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrimeVision — Architecture and Construction in Accra" },
      {
        name: "description",
        content:
          "An architecture and construction studio in Ablekuma, Accra. Design, permits, building and cost control under one roof.",
      },
      { property: "og:title", content: "PrimeVision — Architecture and Construction in Accra" },
      {
        property: "og:description",
        content: "Design, permits, building and cost control under one roof.",
      },
      { property: "og:image", content: "/og-home.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const featuredServices = FEATURED_SERVICE_SLUGS.map((slug) =>
    SERVICES.find((s) => s.slug === slug)!,
  );
  const heroProject = FEATURED_PROJECTS[0];
  const leadWork = FEATURED_PROJECTS[1];
  const workProjects = [FEATURED_PROJECTS[4], FEATURED_PROJECTS[6]];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92svh] flex items-end overflow-hidden bg-navy-deep">
        <img
          src={heroAsset.url}
          alt={`${heroProject.name}, ${heroProject.location}`}
          onError={onHeroError}
          className="img-fade absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container-x pt-36 pb-14 lg:pb-20 text-white">
          <h1 className="max-w-4xl font-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl font-medium">
            Architecture and construction in Accra.
          </h1>
          <p className="mt-7 flex items-center gap-4 text-sm text-white/80">
            <span className="inline-block h-px w-12 bg-white/50" aria-hidden />
            Ablekuma · Accra
          </p>
          <div className="mt-10">
            <Link
              to="/quote"
              className="inline-flex min-h-[3.25rem] items-center bg-background px-7 text-sm font-medium text-foreground transition-colors hover:bg-white"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      {/* FIGURES — small, editorial */}
      <section className="border-b border-border">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 py-12 lg:py-16">
          {STATS.map((s) => (
            <figure key={s.label} className="border-t border-ink/20 pt-4">
              <div className="font-display text-2xl lg:text-3xl text-ink">{s.value}</div>
              <figcaption className="mt-1.5 text-xs text-muted-foreground">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* STUDIO STATEMENT */}
      <section className="py-20 lg:py-32">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <p className="text-[13px] text-copper lg:col-span-3">The studio</p>
          <div className="lg:col-span-9 max-w-2xl">
            <p className="font-display text-2xl sm:text-3xl lg:text-[2.6rem] leading-[1.25] text-ink">
              PrimeVision is an architecture and construction studio in Ablekuma, Accra. We design
              for the climate, guide projects through permits, and build with a firm hand on cost.
            </p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
              One team handles the drawings, the site and the accounts. You deal with the same
              people from first sketch to handover.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES — three, text and photograph */}
      <section className="border-t border-border">
        <div className="container-x">
          {featuredServices.map((s, i) => (
            <article
              key={s.slug}
              className="grid items-center gap-8 border-b border-border py-14 last:border-b-0 lg:grid-cols-12 lg:gap-12 lg:py-20"
            >
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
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
                className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
              >
                <p className="font-display text-sm text-copper">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-3xl lg:text-4xl text-ink">{s.title}</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {s.blurb}
                </p>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="mt-7 inline-flex min-h-[2.75rem] items-center text-sm text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="container-x pt-4 lg:pt-6">
          <Link
            to="/services"
            className="inline-flex min-h-[2.75rem] items-center text-sm text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
          >
            All services
          </Link>
        </div>
      </section>

      {/* SELECTED WORK — large images, name and location only */}
      <section className="py-20 lg:py-32">
        <div className="container-x">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <p className="text-[13px] text-copper lg:col-span-3">Selected work</p>
            <div className="lg:col-span-9 lg:text-right">
              <Link
                to="/projects"
                className="inline-flex min-h-[2.75rem] items-center text-sm text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
              >
                All projects
              </Link>
            </div>
          </div>

          <div className="mt-10 space-y-14 lg:space-y-20">
            <article>
              <Link
                to="/projects"
                className="block overflow-hidden bg-secondary"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={leadWork.image}
                  alt={`${leadWork.name}, ${leadWork.location}`}
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="aspect-[16/10] sm:aspect-[21/10] w-full object-cover"
                />
              </Link>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                <h3 className="font-display text-2xl lg:text-3xl text-ink">{leadWork.name}</h3>
                <p className="text-sm text-muted-foreground">{leadWork.location}</p>
              </div>
            </article>

            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {workProjects.map((p) => (
                <article key={p.id}>
                  <Link
                    to="/projects"
                    className="block overflow-hidden bg-secondary"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={p.image}
                      alt={`${p.name}, ${p.location}`}
                      loading="lazy"
                      width={1280}
                      height={960}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </Link>
                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                    <h3 className="font-display text-2xl text-ink">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS & SECTORS — replaces testimonials */}
      <section className="border-t border-border py-16 lg:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <p className="text-[13px] text-copper lg:col-span-3">Clients &amp; sectors</p>
          <div className="lg:col-span-9">
            <p className="max-w-2xl font-display text-2xl lg:text-3xl leading-snug text-ink">
              Private homes, apartment blocks, offices and industrial works across Greater Accra and
              beyond.
            </p>
            <p className="mt-8 text-sm text-muted-foreground">{PARTNERS.join("  ·  ")}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-background">
        <div className="container-x grid items-end gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl lg:text-5xl font-medium">Have a site in mind?</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-background/70">
              Tell us where it is and what you plan to build. We reply within one working day.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/quote"
              className="inline-flex min-h-[3.25rem] items-center bg-background px-7 text-sm font-medium text-foreground transition-colors hover:bg-white"
            >
              Request a quote
            </Link>
            <p className="mt-5 text-sm text-background/60">
              or call{" "}
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="underline decoration-background/30 underline-offset-4 hover:text-background"
              >
                {SITE.phone}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
