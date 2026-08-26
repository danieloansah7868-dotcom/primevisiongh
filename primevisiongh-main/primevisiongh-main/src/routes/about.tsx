import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { STATS } from "@/lib/site";
import blueprint from "@/assets/about-blueprint.jpg";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — PrimeVision ArchiDesign & Construction" },
      {
        name: "description",
        content:
          "Learn about PrimeVision — a Ghanaian construction, architecture and quantity surveying firm based in Ablekuma, Accra.",
      },
      { property: "og:title", content: "About PrimeVision" },
      {
        property: "og:description",
        content: "A Ghanaian firm engineering integrity into every build.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A Ghanaian firm built on precision and trust."
        subtitle="PrimeVision ArchiDesign & Construction Limited was founded to bring careful, disciplined delivery to the projects that shape Ghana."
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <img
              src={blueprint}
              alt="Architectural blueprint and model"
              loading="lazy"
              width={1600}
              height={1200}
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl lg:text-4xl text-navy font-semibold">
              Designing buildings that earn their place.
            </h2>
            <p className="mt-5 text-muted-foreground">
              We are architects, engineers and builders who care about how a building performs over
              decades, not just on opening day. From Ablekuma to Airport City, we deliver projects
              with discipline and care.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our integrated team gives clients a single point of accountability — architectural
              intent, structural engineering, cost control and on-site execution under one roof.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="border-l-2 border-gold pl-4">
                  <div className="font-display text-3xl text-navy">{s.value}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-x">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-navy text-xs tracking-[0.25em] uppercase font-semibold mb-4">
              <span className="gold-rule" /> Mission, Vision, Values
            </span>
            <h2 className="font-display text-3xl lg:text-4xl text-navy font-semibold">
              What we stand for.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Mission",
                d: "To deliver construction and design services that meet international standards while serving Ghanaian needs.",
              },
              {
                t: "Vision",
                d: "To become West Africa's most trusted name in integrated construction, architecture and engineering.",
              },
              {
                t: "Values",
                d: "Integrity, craft, transparency and respect — on every site, in every drawing, in every invoice.",
              },
            ].map((b) => (
              <div key={b.t} className="bg-card p-8 border border-border">
                <div className="text-gold text-xs uppercase tracking-[0.25em] font-semibold mb-3">
                  {b.t}
                </div>
                <p className="text-navy text-lg leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-10">
            <div>
              <h3 className="font-display text-2xl text-navy mb-5">Why clients choose us</h3>
              <ul className="space-y-3">
                {[
                  "Architects, engineers and QS in-house",
                  "Transparent monthly client reports",
                  "Strict HSE compliance on every site",
                  "Premium finishes from trusted suppliers",
                  "Fixed-scope, fixed-price proposals",
                  "Post-handover maintenance support",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-gold flex-none" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-2xl text-navy mb-5">How we work</h3>
              <ol className="space-y-4">
                {[
                  ["01", "Discover", "We listen to your goals, constraints and site."],
                  ["02", "Design", "Concepts, drawings, BoQ and permitting."],
                  ["03", "Deliver", "On-site execution with weekly client updates."],
                  ["04", "Hand over", "Snag-free completion with maintenance plan."],
                ].map(([n, t, d]) => (
                  <li key={n} className="flex gap-5">
                    <span className="font-display text-gold text-2xl">{n}</span>
                    <div>
                      <div className="font-semibold text-navy">{t}</div>
                      <div className="text-sm text-muted-foreground mt-0.5">{d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
