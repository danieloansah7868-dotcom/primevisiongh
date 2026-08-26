import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/language-switcher";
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

/** Primary links shown in the desktop bar. Every route stays reachable via the footer and mobile menu. */
const PRIMARY_NAV = ["/about", "/services", "/projects", "/contact"] as const;
const SECONDARY_NAV = [
  "/marketplace",
  "/track",
  "/cost-calculator",
  "/materials",
  "/blog",
  "/careers",
  "/portal",
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { t } = useTranslation();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/95 backdrop-blur-[2px] border-b border-border">
      <div className="container-x flex h-18 lg:h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3.5" aria-label="PrimeVision home">
          <img
            src={logo.url}
            alt=""
            className="h-10 w-10 lg:h-11 lg:w-11 object-cover grayscale-[35%]"
          />
          <span className="flex flex-col items-start leading-none text-left">
            <span className="font-display text-lg lg:text-xl font-medium tracking-tight text-foreground">
              PrimeVision
            </span>
            <span className="mt-1.5 text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              ArchiDesign &amp; Construction
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {PRIMARY_NAV.map((to) => (
            <Link
              key={to}
              to={to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {t(NAV_KEYS[to] ?? to)}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher variant="solid" />
          <Link
            to="/quote"
            className="inline-flex items-center justify-center bg-navy px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep"
          >
            {t("common.requestQuote")}
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden -mr-2 flex h-12 w-12 items-center justify-center text-foreground"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-background border-t border-border">
          <nav className="container-x py-6 flex flex-col" aria-label="Mobile">
            <Link
              to="/"
              className="py-4 font-display text-xl text-foreground"
              onClick={() => setOpen(false)}
            >
              {t("nav.home")}
            </Link>
            {PRIMARY_NAV.map((to) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="py-4 font-display text-xl text-foreground border-t border-border"
              >
                {t(NAV_KEYS[to] ?? to)}
              </Link>
            ))}
            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center bg-navy px-5 py-4 text-base font-medium text-primary-foreground"
            >
              {t("common.requestQuote")}
            </Link>

            <p className="eyebrow mt-10 mb-1">{t("nav.more")}</p>
            {SECONDARY_NAV.map((to) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="py-3.5 text-[15px] text-muted-foreground border-t border-border/60"
              >
                {t(NAV_KEYS[to] ?? to)}
              </Link>
            ))}

            <div className="mt-8 pb-10 text-sm text-muted-foreground space-y-2">
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="block py-1.5 text-foreground"
              >
                {SITE.phone}
              </a>
              <a
                href={`${SITE.whatsappLink}?text=${encodeURIComponent(t("wa.msg"))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 underline underline-offset-4 decoration-border hover:text-foreground"
              >
                WhatsApp {SITE.whatsapp}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
