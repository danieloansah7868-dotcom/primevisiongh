import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";
import { LanguageSwitcher } from "@/components/language-switcher";

const NAV_KEYS: Record<string, string> = {
  "/projects": "nav.projects",
  "/services": "nav.services",
  "/about": "nav.about",
  "/contact": "nav.contact",
};

const PRIMARY_LINKS = [
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { t } = useTranslation();

  useEffect(() => setOpen(false), [loc.pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-x flex h-16 lg:h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="group flex items-baseline gap-2.5" aria-label="PrimeVision — home">
          <span className="font-display text-xl lg:text-2xl font-medium tracking-[-0.01em] text-ink">
            PrimeVision
          </span>
          <span className="hidden sm:inline text-[10px] tracking-[0.14em] text-muted-foreground">
            ARCHIDESIGN &amp; CONSTRUCTION
          </span>
        </Link>

        <nav className="hidden lg:flex items-stretch self-stretch" aria-label="Primary">
          {PRIMARY_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="flex items-center border-b-2 border-transparent px-1 text-sm text-muted-foreground transition-colors hover:text-ink"
              activeProps={{ className: "border-copper text-ink" }}
              activeOptions={{ exact: false }}
            >
              {t(NAV_KEYS[l.to] ?? l.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <LanguageSwitcher variant="solid" />
          <Link
            to="/quote"
            className="inline-flex items-center bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep"
          >
            Request a quote
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden -mr-2 flex h-11 w-11 items-center justify-center text-ink"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-x flex flex-col py-2" aria-label="Mobile">
            {PRIMARY_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="flex min-h-[3.25rem] items-center border-b border-border/60 text-base text-ink last:border-b-0"
                activeProps={{ className: "text-copper" }}
              >
                {t(NAV_KEYS[l.to] ?? l.label)}
              </Link>
            ))}
            <Link
              to="/quote"
              className="mt-4 inline-flex min-h-[3.25rem] items-center justify-center bg-primary px-5 text-sm font-medium text-primary-foreground"
            >
              Request a quote
            </Link>
            <div className="flex flex-col gap-1 py-5 text-sm text-muted-foreground">
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="py-1.5">
                Call {SITE.phone}
              </a>
              <a
                href={`${SITE.whatsappLink}?text=${encodeURIComponent("Hello PrimeVision, I'd like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5"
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
