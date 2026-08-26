import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { QuietImage } from "@/components/quiet-image";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — PrimeVision" },
      {
        name: "description",
        content:
          "Residential, commercial and design commissions by PrimeVision across Greater Accra and Ghana.",
      },
      { property: "og:title", content: "Projects by PrimeVision" },
      {
        property: "og:description",
        content: "Residential, commercial and design commissions across Greater Accra.",
      },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

type Project = (typeof FEATURED_PROJECTS)[number];

function isDesignCommission(p: Project) {
  return p.completion === "Design complete";
}

function galleryOf(p: Project): string[] | null {
  if ("gallery" in p && Array.isArray((p as { gallery?: string[] }).gallery)) {
    return (p as { gallery: string[] }).gallery;
  }
  return null;
}

function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const list =
    filter === "All" ? FEATURED_PROJECTS : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Built and drawn across Greater Accra."
        subtitle="Homes, workplaces and design commissions. Photographed on site, not rendered."
      />
      <section className="py-14 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap gap-x-8 gap-y-3 mb-14 lg:mb-20 border-b border-border pb-6">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "pb-1 text-sm font-medium transition-colors border-b -mb-[25px]",
                  filter === c
                    ? "text-foreground border-gold"
                    : "text-muted-foreground border-transparent hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-16 lg:gap-y-24">
            {list.map((p, i) => {
              const gallery = galleryOf(p);
              const wide = i % 2 === 0;
              return (
                <article
                  key={p.id}
                  className={cn("group", wide ? "lg:col-span-7" : "lg:col-span-5 lg:mt-20")}
                >
                  {gallery ? (
                    <div className="grid grid-cols-2 gap-3">
                      {gallery.map((src, j) => (
                        <div key={src} className="aspect-[4/5] overflow-hidden bg-stone-deep">
                          <QuietImage
                            src={src}
                            alt={`${p.name}${j === 0 ? " — day" : " — dusk"}`}
                            loading="lazy"
                            width={960}
                            height={1200}
                            className="h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-90"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      className={cn(
                        "overflow-hidden bg-stone-deep",
                        wide ? "aspect-[3/2]" : "aspect-[4/5]",
                      )}
                    >
                      <QuietImage
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        width={1280}
                        height={960}
                        className="h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-90"
                      />
                    </div>
                  )}
                  <div className="mt-5">
                    <p className="eyebrow">
                      {p.category}
                      {isDesignCommission(p) ? " · Design commission" : ""}
                    </p>
                    <div className="mt-2.5 flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-xl lg:text-2xl font-medium">{p.name}</h2>
                      <span className="text-sm text-muted-foreground flex-none">{p.location}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
