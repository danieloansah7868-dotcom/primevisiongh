import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — PrimeVision" },
      {
        name: "description",
        content:
          "Built work and design commissions — residential, commercial, industrial and renovation projects across Ghana.",
      },
      { property: "og:title", content: "Projects by PrimeVision" },
      { property: "og:description", content: "Built work and design commissions across Ghana." },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

type Project = (typeof FEATURED_PROJECTS)[number];

function typologyOf(p: Project) {
  return "typology" in p ? (p as { typology?: string }).typology : p.category;
}

function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const list =
    filter === "All" ? FEATURED_PROJECTS : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Selected projects."
        subtitle="Built work and design commissions — homes, offices, industrial works and renovations across Ghana."
      />

      <section className="pb-24 lg:pb-36">
        <div className="container-x">
          <div
            className="flex flex-wrap gap-x-8 gap-y-1 border-b border-border"
            role="group"
            aria-label="Filter projects"
          >
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  "flex min-h-[3rem] items-center text-sm transition-colors",
                  filter === c
                    ? "text-ink underline decoration-copper decoration-1 underline-offset-[10px]"
                    : "text-muted-foreground hover:text-ink",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
            {list.map((p, i) => {
              const wide = i % 2 === 0;
              return (
                <article
                  key={p.id}
                  className={cn("md:col-span-1", wide ? "lg:col-span-7" : "lg:col-span-5")}
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden bg-secondary",
                      wide ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3] lg:aspect-[4/3.4]",
                    )}
                  >
                    <img
                      src={p.image}
                      alt={`${p.name}, ${p.location}`}
                      loading="lazy"
                      width={1280}
                      height={960}
                      className="img-fade absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="text-[13px] text-copper">{typologyOf(p)}</p>
                    <h2 className="mt-1.5 font-display text-xl lg:text-2xl text-ink">{p.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{p.location}</p>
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
