import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { BLOG_POSTS } from "@/lib/site";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — PrimeVision Construction" },
      { name: "description", content: "Insights on construction, architecture, building regulations and cost saving in Ghana." },
      { property: "og:title", content: "PrimeVision Blog" },
      { property: "og:description", content: "Construction insights from the PrimeVision team." },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <>
      <PageHero eyebrow="Insights" title="Notes from the site and the studio." subtitle="Construction tips, building regulations, architecture and engineering — written by our team." />
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <article className="grid lg:grid-cols-2 gap-10 items-center bg-card border border-border p-8 lg:p-12 mb-12">
            <div className="aspect-[4/3] bg-secondary" />
            <div>
              <div className="text-xs uppercase tracking-widest text-gold font-semibold">{featured.category}</div>
              <h2 className="font-display text-3xl text-navy mt-2">{featured.title}</h2>
              <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{featured.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{featured.read}</span>
              </div>
              <button className="mt-6 text-sm text-navy font-semibold inline-flex items-center gap-2 hover:text-gold">Read article <ArrowRight className="h-4 w-4" /></button>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((p) => (
              <article key={p.slug} className="group bg-card border border-border overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[16/10] bg-secondary" />
                <div className="p-6">
                  <div className="text-xs uppercase tracking-widest text-gold font-semibold">{p.category}</div>
                  <h3 className="font-display text-lg text-navy mt-2 group-hover:text-gold transition-colors">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{p.excerpt}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{p.date}</span><span>·</span><span>{p.read}</span>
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