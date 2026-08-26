import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/site";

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

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="mt-24 bg-navy-deep text-background/75">
      <div className="container-x grid gap-12 lg:grid-cols-12 py-16 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-block">
            <span className="font-display text-2xl font-medium text-background">PrimeVision</span>
            <span className="block mt-1 text-[10px] tracking-[0.14em] text-background/50">
              ARCHIDESIGN &amp; CONSTRUCTION
            </span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-background/60">
            An architecture and construction studio in Ablekuma, Accra. Design, permits, building
            and cost control under one roof.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-background/60">{SITE.hours}</p>
        </div>

        <nav className="lg:col-span-3" aria-label="Footer">
          <h4 className="text-[11px] tracking-[0.14em] text-background/45 mb-5">Explore</h4>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="py-1 inline-block hover:text-background transition-colors"
                >
                  {t(NAV_KEYS[l.to] ?? l.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h4 className="text-[11px] tracking-[0.14em] text-background/45 mb-5">Services</h4>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="py-1 inline-block hover:text-background transition-colors"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[11px] tracking-[0.14em] text-background/45 mb-5">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="py-1 inline-block hover:text-background transition-colors"
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={`${SITE.whatsappLink}?text=${encodeURIComponent("Hello PrimeVision, I'd like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 inline-block hover:text-background transition-colors"
              >
                WhatsApp {SITE.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="py-1 inline-block hover:text-background transition-colors"
              >
                {SITE.email}
              </a>
            </li>
            <li className="pt-1 leading-relaxed text-background/60">{SITE.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container-x flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-6 text-xs text-background/45">
          <p>© {new Date().getFullYear()} PrimeVision ArchiDesign &amp; Construction Limited</p>
          <p>Ablekuma · Accra · Ghana</p>
        </div>
      </div>
    </footer>
  );
}
