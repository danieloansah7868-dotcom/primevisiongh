import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { CAREERS, SITE } from "@/lib/site";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — PrimeVision Construction" },
      { name: "description", content: "Build your career with PrimeVision. Current openings in engineering, design, QS and project delivery in Accra." },
      { property: "og:title", content: "Careers at PrimeVision" },
      { property: "og:description", content: "Join a Ghanaian construction firm that builds with integrity." },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build your career on real projects." subtitle="We're growing — and we hire for craft, character and curiosity." />
      <section className="py-20 lg:py-28">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl text-navy mb-6">Open positions</h2>
            <div className="divide-y divide-border border border-border bg-card">
              {CAREERS.map((j) => (
                <div key={j.title} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-secondary transition-colors">
                  <div>
                    <h3 className="font-display text-lg text-navy">{j.title}</h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{j.dept}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{j.location}</span>
                      <span className="bg-navy text-white px-2 py-0.5 text-[10px] uppercase tracking-widest">{j.type}</span>
                    </div>
                  </div>
                  <a href={`mailto:${SITE.email}?subject=Application: ${encodeURIComponent(j.title)}`} className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold">
                    Apply <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <aside className="bg-navy text-white p-8 h-fit">
            <h3 className="font-display text-xl mb-3">Don't see your role?</h3>
            <p className="text-sm text-white/75">We're always interested in meeting talented architects, engineers, foremen and skilled tradespeople.</p>
            <a href={`mailto:${SITE.email}?subject=Open application`} className="mt-5 inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-soft">
              Send your CV <ArrowRight className="h-4 w-4" />
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}