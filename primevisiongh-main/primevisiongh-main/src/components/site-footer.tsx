import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/site";
import { SafeImage } from "@/components/safe-image";
const LOGO_SRC = "/logo.jpg";

const NAV_KEYS: Record<string, string> = {
  "/": "nav.home", "/about": "nav.about", "/services": "nav.services",
  "/projects": "nav.projects", "/marketplace": "nav.marketplace",
  "/track": "nav.tracking", "/cost-calculator": "nav.calculator",
  "/materials": "nav.materials", "/blog": "nav.blog",
  "/careers": "nav.careers", "/contact": "nav.contact", "/portal": "nav.portal",
};

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="bg-navy-deep text-white/80 pt-16 pb-8 mt-24">
      <div className="container-x grid gap-12 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <SafeImage src={LOGO_SRC} alt="PrimeVision" className="h-12 w-12 rounded-sm object-cover" />
            <div className="self-stretch w-px bg-white/25" aria-hidden />
            <div className="flex flex-col items-start text-left leading-none">
              <span className="text-white font-sans font-extrabold uppercase text-xl tracking-[0.22em]">PrimeVision</span>
              <span className="mt-1 text-white/85 font-sans font-semibold uppercase text-[11px] tracking-[0.2em]">ArchiDesign and Construction</span>
              <span className="my-1.5 h-px w-full bg-white/20" aria-hidden />
              <span className="text-gold uppercase text-[9px] tracking-[0.3em]">Innovating Designs, Building Futures</span>
            </div>
          </div>
          <p className="text-sm text-white/70 max-w-xs">{t("footer.tagline")}</p>
          <div className="flex gap-3 pt-2">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 grid place-items-center rounded-sm border border-white/20 hover:border-gold hover:text-gold transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">{t("footer.explore")}</h4>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold transition-colors">{t(NAV_KEYS[l.to] ?? l.label)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">{t("footer.services")}</h4>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link to="/services" className="hover:text-gold transition-colors">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-gold flex-none mt-0.5" />{SITE.address}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-gold flex-none mt-0.5" />{SITE.phone}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-gold flex-none mt-0.5" />{SITE.email}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 text-gold flex-none mt-0.5" />{SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
        <p>© {new Date().getFullYear()} PrimeVision ArchiDesign & Construction Limited. {t("footer.rights")}</p>
        <p>{t("footer.built")}</p>
      </div>
    </footer>
  );
}