import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ArrowRight, CheckCircle2, Star, Quote, Building2, DraftingCompass, Calculator, ClipboardList, Hammer, Wrench, Sofa, Coins, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-construction.jpg";
import { SITE, STATS, SERVICES, FEATURED_PROJECTS, TESTIMONIALS, PARTNERS } from "@/lib/site";
import { SafeImage } from "@/components/safe-image";

const iconMap = { Building2, DraftingCompass, Calculator, ClipboardList, Hammer, Wrench, Sofa, Coins, ShieldCheck } as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `PrimeVision ArchiDesign & Construction — Building Excellence in Ghana` },
      { name: "description", content: "Premium construction, architectural design, quantity surveying and project management in Accra, Ghana." },
      { property: "og:title", content: "PrimeVision ArchiDesign & Construction" },
      { property: "og:description", content: "Building Excellence. Designing the Future." },
      { property: "og:image", content: "/og-home.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const { t } = useTranslation();
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden">
        <SafeImage
          src={heroImg}
          alt="Modern building under construction in Accra"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container-x pb-20 lg:pb-28 pt-32 text-white">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 text-gold text-xs tracking-[0.25em] uppercase mb-5">
              <span className="gold-rule" /> {t("hero.eyebrow")}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.05]">
              {t("hero.titleA")}<br />
              <span className="text-gold">{t("hero.titleB")}</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/85 max-w-2xl">{t("hero.subtitle")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors">
                {t("hero.getFreeQuote")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                {t("hero.viewProjects")}
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 backdrop-blur-sm">
            {STATS.map((s) => (
              <div key={s.label} className="bg-navy-deep/60 p-5 lg:p-7">
                <div className="font-display text-2xl lg:text-4xl text-gold">{s.value}</div>
                <div className="text-xs lg:text-sm text-white/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-navy text-xs tracking-[0.25em] uppercase font-semibold mb-4">
              <span className="gold-rule" /> {t("home.whyEyebrow")}
            </span>
            <h2 className="font-display text-3xl lg:text-5xl text-navy font-semibold leading-tight">{t("home.whyTitle")}</h2>
            <p className="mt-5 text-muted-foreground">{t("home.whyBody")}</p>
            <ul className="mt-8 space-y-3.5">
              {[t("home.why1"), t("home.why2"), t("home.why3"), t("home.why4")].map((line) => (
                <li key={line} className="flex gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-gold flex-none" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
              <SafeImage
                src={FEATURED_PROJECTS[1].image}
                alt="Recent commercial project"
                className="h-full w-full object-cover"
                loading="lazy"
                width={1280}
                height={960}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-navy text-white p-6 max-w-[220px] hidden md:block">
              <div className="text-gold font-display text-4xl">12+</div>
              <div className="text-xs uppercase tracking-widest text-white/70 mt-1">years building Accra</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-navy text-xs tracking-[0.25em] uppercase font-semibold mb-4">
                <span className="gold-rule" /> {t("home.servicesEyebrow")}
              </span>
              <h2 className="font-display text-3xl lg:text-5xl text-navy font-semibold">{t("home.servicesTitle")}</h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-navy hover:text-gold inline-flex items-center gap-2">
              {t("common.viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((s) => {
              const Icon = iconMap[s.icon as keyof typeof iconMap];
              return (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group bg-card p-7 border border-border hover:border-gold transition-all hover:-translate-y-1 hover:shadow-xl block"
                >
                  <Icon className="h-9 w-9 text-gold mb-5" />
                  <h3 className="font-display text-xl text-navy mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.blurb}</p>
                  <div className="mt-5 text-xs text-gold inline-flex items-center gap-2 font-semibold tracking-wider uppercase">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-navy text-xs tracking-[0.25em] uppercase font-semibold mb-4">
                <span className="gold-rule" /> {t("home.projectsEyebrow")}
              </span>
              <h2 className="font-display text-3xl lg:text-5xl text-navy font-semibold">{t("home.projectsTitle")}</h2>
            </div>
            <Link to="/projects" className="text-sm font-semibold text-navy hover:text-gold inline-flex items-center gap-2">
              {t("common.viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.slice(0, 3).map((p) => (
              <article key={p.id} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden bg-secondary">
                  <SafeImage src={p.image} alt={p.name} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-5">
                  <div className="text-xs uppercase tracking-widest text-gold">{p.category}</div>
                  <h3 className="font-display text-xl text-navy mt-1.5">{p.name}</h3>
                  <div className="text-sm text-muted-foreground mt-1">{p.location}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-navy text-white">
        <div className="container-x">
          <div className="max-w-2xl mb-14">
            <span className="inline-flex items-center gap-2 text-gold text-xs tracking-[0.25em] uppercase font-semibold mb-4">
              <span className="gold-rule" /> {t("home.testimonialsEyebrow")}
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold">{t("home.testimonialsTitle")}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="bg-white/5 backdrop-blur-sm border border-white/10 p-7">
                <Quote className="h-8 w-8 text-gold mb-4" />
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="text-white/85 leading-relaxed">"{t.text}"</blockquote>
                <figcaption className="mt-5 pt-5 border-t border-white/10">
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-xs text-white/60 mt-0.5">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-14 border-y border-border">
        <div className="container-x">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-muted-foreground mb-8">{t("home.partners")}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {PARTNERS.map((p) => (
              <span key={p} className="text-sm font-semibold text-navy/60 hover:text-navy transition-colors">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="bg-navy text-white p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-gold/10 to-transparent" />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-display text-3xl lg:text-5xl font-semibold leading-tight">{t("home.ctaTitle")}</h2>
                <p className="mt-4 text-white/75 max-w-lg">{t("home.ctaBody")}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/quote" className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors">
                  {t("home.ctaRequest")} <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
                  {t("common.callUs")} {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
