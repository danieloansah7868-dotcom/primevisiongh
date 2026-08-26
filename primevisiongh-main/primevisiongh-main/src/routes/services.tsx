import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SERVICES } from "@/lib/site";
import { ArrowRight } from "lucide-react";

import img216 from "@/assets/portfolio/IMG_0216.jpeg.asset.json";
import img341 from "@/assets/portfolio/IMG_0341.jpeg.asset.json";
import img342 from "@/assets/portfolio/IMG_0342.jpeg.asset.json";
import img346 from "@/assets/portfolio/IMG_0346.jpeg.asset.json";
import img347 from "@/assets/portfolio/IMG_0347.jpeg.asset.json";
import img371 from "@/assets/portfolio/IMG_0371.jpeg.asset.json";
import img373 from "@/assets/portfolio/IMG_0373.jpeg.asset.json";
import pokuasiDay from "@/assets/portfolio/pokuasi-day.png.asset.json";
import blueprint from "@/assets/about-blueprint.jpg";
import { QuietImage } from "@/components/quiet-image";

/** A real photograph for each service — site work, completed builds and drawings. */
const SERVICE_IMAGES: Record<string, string> = {
  "building-construction": img216.url,
  "architectural-design": pokuasiDay.url,
  "quantity-surveying": blueprint,
  "project-management": img341.url,
  renovation: img373.url,
  "structural-engineering": img347.url,
  "interior-design": img371.url,
  "cost-estimation": img342.url,
  maintenance: img346.url,
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — PrimeVision" },
      {
        name: "description",
        content:
          "Architectural design, building construction, quantity surveying and the services around them — delivered by one studio in Accra.",
      },
      { property: "og:title", content: "Services — PrimeVision" },
      {
        property: "og:description",
        content: "Design, build and cost control from one studio in Accra.",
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
        eyebrow="Services"
        title="Design, build and cost — in one studio."
        subtitle="Architects, engineers and quantity surveyors under one roof in Ablekuma. We carry a project from the first site visit to the final account."
      />

      <section className="py-4 lg:py-8">
        <div className="container-x">
          {SERVICES.map((s, i) => (
            <article
              key={s.slug}
              className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start py-14 lg:py-20 border-t border-border last:border-b"
            >
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <p className="font-display text-lg text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-2xl lg:text-4xl font-medium text-balance">
                  {s.title}
                </h2>
                <p className="mt-6 text-foreground/80 leading-relaxed">{s.intro}</p>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-8 decoration-border hover:decoration-gold transition-colors"
                >
                  {s.title} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="lg:col-span-7">
                <div className="aspect-[16/10] overflow-hidden bg-stone-deep">
                  <QuietImage
                    src={SERVICE_IMAGES[s.slug]}
                    alt={s.title}
                    loading={i < 2 ? "eager" : "lazy"}
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </div>
                <ul className="mt-8 grid sm:grid-cols-2 gap-x-10">
                  {s.highlights.map((h: string) => (
                    <li
                      key={h}
                      className="py-3 border-t border-border text-sm text-muted-foreground"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-stone-deep py-16 lg:py-20">
        <div className="container-x flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <h2 className="font-display text-2xl lg:text-4xl font-medium max-w-xl text-balance">
            Not sure where to start?
          </h2>
          <div className="flex flex-col items-start gap-4">
            <p className="text-sm text-muted-foreground max-w-sm">
              Send a few lines about your site. We will tell you what you need — design, costing or
              a build programme.
            </p>
            <Link
              to="/quote"
              className="inline-flex items-center justify-center bg-navy px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
