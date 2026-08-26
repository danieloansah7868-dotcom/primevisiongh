import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { SITE, STATS, FEATURED_PROJECTS, PARTNERS } from "@/lib/site";

import img233 from "@/assets/portfolio/IMG_0233.jpeg.asset.json";
import img234 from "@/assets/portfolio/IMG_0234.jpeg.asset.json";
import img216 from "@/assets/portfolio/IMG_0216.jpeg.asset.json";
import img228 from "@/assets/portfolio/IMG_0228.jpeg.asset.json";
import img341 from "@/assets/portfolio/IMG_0341.jpeg.asset.json";
import img346 from "@/assets/portfolio/IMG_0346.jpeg.asset.json";
import img373 from "@/assets/portfolio/IMG_0373.jpeg.asset.json";
import pokuasiDay from "@/assets/portfolio/pokuasi-day.png.asset.json";
import blueprint from "@/assets/about-blueprint.jpg";
import { QuietImage } from "@/components/quiet-image";

const HOME_SERVICES = [
  { slug: "building-construction", image: img216.url, key: "svc1" },
  { slug: "architectural-design", image: pokuasiDay.url, key: "svc2" },
  { slug: "quantity-surveying", image: blueprint, key: "svc3" },
] as const;

const FEATURED_WORK = [
  { id: "5", image: img341.url, span: "lg:col-span-7", aspect: "aspect-[3/2]" },
  {
    id: "7",
    image: img346.url,
    span: "lg:col-span-5",
    aspect: "aspect-[3/2] lg:aspect-[7/8] lg:mt-16",
  },
  { id: "4", image: img228.url, span: "lg:col-span-5", aspect: "aspect-[3/2] lg:aspect-[7/8]" },
  { id: "10", image: img373.url, span: "lg:col-span-7", aspect: "aspect-[3/2] lg:mt-16" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrimeVision — Architecture and construction in Accra" },
      { name: "description", content: SITE.description },
      { property: "og:title", content: "PrimeVision ArchiDesign & Construction" },
      {
        property: "og:description",
        content: "Architecture and construction in Accra. Ablekuma · Accra.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const { t } = useTranslation();
  const work = FEATURED_WORK.map((w) => ({
    ...w,
    project: FEATURED_PROJECTS.find((p) => p.id === w.id)!,
  }));

  return (
    <>
      {/* HERO — full-bleed photograph of Manhean Heights, Ablekuma */}
      <section className="relative min-h-[92svh] flex items-end overflow-hidden bg-navy-deep">
        <QuietImage
          src={img233.url}
          alt="Manhean Heights apartments, Ablekuma, Accra"
          className="absolute inset-0 h-full w-full object-cover animate-img-fade"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative container-x pb-16 lg:pb-24 pt-40 text-white w-full">
          <p className="text-[11px] lg:text-xs font-medium uppercase tracking-[0.18em] text-white/70">
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] sm:text-6xl lg:text-7xl font-medium leading-[1.04] max-w-4xl text-balance">
            {t("hero.title")}
          </h1>
          <div className="mt-10 lg:mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center bg-white px-7 py-4 text-sm font-medium text-navy transition-colors hover:bg-white/85"
            >
              {t("common.requestQuote")}
            </Link>
            <span className="text-sm text-white/75">{t("hero.place")}</span>
          </div>
          <p className="mt-12 lg:mt-16 text-[11px] uppercase tracking-[0.16em] text-white/50">
            {t("hero.caption")}
          </p>
        </div>
      </section>

      {/* STUDIO NOTE */}
      <section className="py-20 lg:py-32">
        <div className="container-x">
          <p className="eyebrow mb-8">{t("home.introEyebrow")}</p>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl lg:text-[2.75rem] leading-[1.15] font-medium max-w-2xl text-balance">
                {t("home.introTitle")}
              </h2>
              <p className="mt-8 text-foreground/80 leading-relaxed max-w-xl">
                {t("home.introBody1")}
              </p>
              <p className="mt-5 text-foreground/80 leading-relaxed max-w-xl">
                {t("home.introBody2")}
              </p>

              {/* Small editorial figures — kept quiet on purpose */}
              <div className="mt-12 flex gap-10 lg:gap-14">
                {STATS.slice(0, 2).map((s, i) => (
                  <div
                    key={s.label}
                    className={i > 0 ? "pl-10 lg:pl-14 border-l border-border" : undefined}
                  >
                    <div className="font-display text-3xl lg:text-4xl font-medium">{s.value}</div>
                    <div className="mt-1.5 text-xs text-muted-foreground">
                      {s.label.toLowerCase()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden bg-stone-deep">
                <QuietImage
                  src={img234.url}
                  alt="Airport City boutique office, Accra"
                  loading="lazy"
                  width={1280}
                  height={1600}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Airport City · Accra
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES — three disciplines, text and photograph */}
      <section className="border-t border-border">
        <div className="container-x">
          <div className="py-16 lg:py-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="eyebrow mb-5">{t("home.servicesEyebrow")}</p>
              <h2 className="font-display text-3xl lg:text-5xl font-medium">
                {t("home.servicesTitle")}
              </h2>
            </div>
            <Link
              to="/services"
              className="text-sm font-medium text-foreground inline-flex items-center gap-2 underline underline-offset-8 decoration-border hover:decoration-gold transition-colors"
            >
              {t("common.viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y divide-border border-b border-border">
            {HOME_SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group grid lg:grid-cols-12 gap-8 lg:gap-16 items-center py-12 lg:py-16"
              >
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <p className="font-display text-lg text-muted-foreground">0{i + 1}</p>
                  <h3 className="mt-3 font-display text-2xl lg:text-3xl font-medium">
                    {t(`home.services.${s.slug}.title`)}
                  </h3>
                  <p className="mt-4 text-foreground/75 leading-relaxed max-w-md">
                    {t(`home.services.${s.slug}.body`)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-8 decoration-border group-hover:decoration-gold transition-colors">
                    {t("common.learnMore")} <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <div className="aspect-[16/10] overflow-hidden bg-stone-deep">
                    <QuietImage
                      src={s.image}
                      alt={t(`home.services.${s.slug}.title`)}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-90"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK — image first, name and place only */}
      <section className="py-20 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <p className="eyebrow mb-5">{t("home.workEyebrow")}</p>
              <h2 className="font-display text-3xl lg:text-5xl font-medium">
                {t("home.workTitle")}
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-sm font-medium text-foreground inline-flex items-center gap-2 underline underline-offset-8 decoration-border hover:decoration-gold transition-colors"
            >
              {t("common.viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-x-8 gap-y-14">
            {work.map(({ project, image, span, aspect }) => (
              <article key={project.id} className={`group ${span}`}>
                <div className={`${aspect} overflow-hidden bg-stone-deep`}>
                  <QuietImage
                    src={image}
                    alt={project.name}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-90"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl lg:text-2xl font-medium">{project.name}</h3>
                  <span className="text-sm text-muted-foreground flex-none">
                    {project.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED CLIENTS & SECTORS — replaces testimonials until real quotes exist */}
      <section className="border-t border-border bg-stone-deep py-20 lg:py-28">
        <div className="container-x">
          <p className="eyebrow mb-6">{t("home.sectorsEyebrow")}</p>
          <p className="font-display text-2xl lg:text-4xl font-medium leading-snug max-w-3xl text-balance">
            {t("home.sectorsLine")}
          </p>
          <p className="mt-8 text-sm text-muted-foreground">{t("home.sectorsList")}</p>
          <div className="mt-14 pt-6 border-t border-ink/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
            <span className="eyebrow flex-none">{t("home.membersLabel")}</span>
            <span className="text-sm text-muted-foreground">{PARTNERS.join(" · ")}</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-20 lg:py-28">
        <div className="container-x grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl lg:text-5xl font-medium leading-tight">
              {t("home.ctaTitle")}
            </h2>
            <p className="mt-5 text-white/70 max-w-lg leading-relaxed">{t("home.ctaBody")}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start gap-5">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center bg-white px-7 py-4 text-sm font-medium text-navy transition-colors hover:bg-white/85"
            >
              {t("common.requestQuote")}
            </Link>
            <a
              href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
              className="text-sm text-white/70 underline underline-offset-4 decoration-white/30 hover:text-white transition-colors"
            >
              {t("home.ctaCall")} {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
