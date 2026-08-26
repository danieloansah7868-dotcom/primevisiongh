import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from "@/lib/site";
import { MapPin, Calendar, Coins } from "lucide-react";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/safe-image";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — PrimeVision Construction" },
      { name: "description", content: "A selection of residential, commercial, industrial and renovation projects delivered by PrimeVision in Ghana." },
      { property: "og:title", content: "Projects by PrimeVision" },
      { property: "og:description", content: "A selection of recent work across Ghana." },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const list = filter === "All" ? FEATURED_PROJECTS : FEATURED_PROJECTS.filter((p) => p.category === filter);
  return (
    <>
      <PageHero eyebrow="Our portfolio" title="Projects that shape modern Ghana." subtitle="Filter by sector to explore recent work." />
      <section className="py-16 lg:py-24">
        <div className="container-x">
          <div className="flex flex-wrap gap-2 mb-10">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "px-4 py-2 text-xs uppercase tracking-widest border transition-colors font-semibold",
                  filter === c ? "bg-navy text-white border-navy" : "border-border text-muted-foreground hover:border-navy hover:text-navy",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <article key={p.id} className="group bg-card border border-border overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] overflow-hidden bg-secondary relative">
                  <SafeImage src={p.image} alt={p.name} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-3 left-3 bg-gold text-navy text-[10px] uppercase tracking-widest font-bold px-2.5 py-1">{p.category}</div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-navy/20">
                    <div className="h-full bg-gold" style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
                {"gallery" in p && Array.isArray((p as { gallery?: string[] }).gallery) && (
                  <div className="grid grid-cols-2 gap-px bg-border">
                    {(p as { gallery: string[] }).gallery.map((src, i) => (
                      <SafeImage
                        key={src}
                        src={src}
                        alt={`${p.name} view ${i + 1}`}
                        loading="lazy"
                        className="h-24 w-full object-cover"
                      />
                    ))}
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-display text-lg text-navy">{p.name}</h3>
                  <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" />{p.location}</div>
                    <div className="flex items-center gap-2"><Coins className="h-3.5 w-3.5 text-gold" />{p.budget}</div>
                    <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-gold" />Completion {p.completion}</div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold text-navy">{p.progress}%</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}