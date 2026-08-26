import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { SITE, SERVICES } from "@/lib/site";
import logo from "@/assets/primevision-logo-2.jpeg.asset.json";

const NAV_KEYS: Record<string, string> = {
  "/": "nav.home",
  "/about": "nav.about",
  "/services": "nav.services",
  "/projects": "nav.projects",
  "/marketplace": "nav.marketplace",
  "/track": "nav.tracking",
  "/cost-calculator": "nav.calculator",
  "/materials": "nav.materials",
  "/blog": "nav.blog",
  "/careers": "nav.careers",
  "/contact": "nav.contact",
  "/portal": "nav.portal",
};

const STUDIO_LINKS = ["/", "/about", "/services", "/projects", "/contact"] as const;
const TOOLS_LINKS = [
  "/marketplace",
  "/track",
  "/cost-calculator",
  "/materials",
  "/blog",
  "/careers",
  "/portal",
] as const;

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="bg-navy-deep text-white/70 mt-24">
      <div className="container-x pt-16 lg:pt-20 pb-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3.5">
            <img src={logo.url} alt="" className="h-10 w-10 object-cover grayscale" />
            <span className="flex flex-col items-start leading-none text-left">
              <span className="font-display text-lg font-medium tracking-tight text-white">
                PrimeVision
              </span>
              <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                ArchiDesign &amp; Construction
              </span>
            </span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-white/60 max-w-xs">
            {t("footer.tagline")}
          </p>
        </div>

        <div className="lg:col-span-2">
          <h4 className="eyebrow mb-5 !text-white/45">{t("footer.studio")}</h4>
          <ul className="space-y-3 text-sm">
            {STUDIO_LINKS.map((to) => (
              <li key={to}>
                <Link to={to} className="hover:text-white transition-colors">
                  {t(NAV_KEYS[to] ?? to)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="eyebrow mb-5 !text-white/45">{t("footer.tools")}</h4>
          <ul className="space-y-3 text-sm">
            {TOOLS_LINKS.map((to) => (
              <li key={to}>
                <Link to={to} className="hover:text-white transition-colors">
                  {t(NAV_KEYS[to] ?? to)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="eyebrow mb-5 !text-white/45">{t("footer.services")}</h4>
          <ul className="space-y-3 text-sm">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="hover:text-white transition-colors"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="eyebrow mb-5 !text-white/45">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm">
            <li>{SITE.address}</li>
            <li>
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={`${SITE.whatsappLink}?text=${encodeURIComponent(t("wa.msg"))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp {SITE.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                {SITE.email}
              </a>
            </li>
            <li className="text-white/50">{SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
        <p>
          © {new Date().getFullYear()} PrimeVision ArchiDesign &amp; Construction Limited.{" "}
          {t("footer.rights")}
        </p>
        <p>Ablekuma · Accra</p>
      </div>
    </footer>
  );
}
