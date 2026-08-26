import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SafeImage } from "@/components/safe-image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LOGO_SRC = "/logo.jpg";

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

// Keep the paths static at module scope. Filtering NAV_LINKS here creates a circular
// SSR module dependency in the production bundle, where NAV_LINKS may not be initialized yet.
const TOP_LINK_PATHS = new Set(["/", "/about", "/services", "/projects", "/contact"]);

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  const { t } = useTranslation();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = (scrolled: boolean) =>
    cn(
      "text-sm font-medium transition-colors hover:text-gold",
      scrolled ? "text-foreground" : "text-white/90"
    );
  const topLinks = NAV_LINKS.filter((link) => TOP_LINK_PATHS.has(link.to));
  const moreLinks = NAV_LINKS.filter((link) => !TOP_LINK_PATHS.has(link.to));

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent",
      )}
    >
      <div className="container-x flex h-16 lg:h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <SafeImage
            src={LOGO_SRC}
            alt="PrimeVision ArchiDesign & Construction"
            className="h-11 w-11 rounded-sm object-cover"
          />
          <span
            className={cn(
              "self-stretch w-px my-1",
              scrolled ? "bg-border" : "bg-white/30",
            )}
            aria-hidden
          />
          <span className="flex flex-col items-start text-left leading-none">
            <span
              className={cn(
                "font-sans font-extrabold uppercase text-base lg:text-xl tracking-[0.22em]",
                scrolled ? "text-navy" : "text-white",
              )}
            >
              PrimeVision
            </span>
            <span
              className={cn(
                "mt-1 font-sans font-semibold uppercase text-[9px] lg:text-[11px] tracking-[0.2em]",
                scrolled ? "text-navy/80" : "text-white/85",
              )}
            >
              ArchiDesign and Construction
            </span>
            <span
              className={cn(
                "my-1.5 h-px w-full",
                scrolled ? "bg-border" : "bg-white/25",
              )}
              aria-hidden
            />
            <span className="text-[8px] lg:text-[9px] uppercase tracking-[0.3em] text-gold">
              Innovating Designs, Building Futures
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {topLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={navLinkClass(scrolled)}
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {t(NAV_KEYS[l.to] ?? l.label)}
            </Link>
          ))}

          {/* More dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition-colors hover:text-gold focus:outline-none",
                  scrolled ? "text-foreground" : "text-white/90",
                )}
              >
                {t("nav.more", "More")}{" "}
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[200px]">
              {moreLinks.map((l) => (
                <DropdownMenuItem key={l.to} asChild>
                  <Link
                    to={l.to}
                    className="cursor-pointer"
                    activeProps={{ className: "text-gold" }}
                  >
                    {t(NAV_KEYS[l.to] ?? l.label)}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* CTA area */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher variant={scrolled ? "solid" : "ghost"} />
          <a
            href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
            className={cn(
              "flex items-center gap-2 text-sm",
              scrolled ? "text-muted-foreground" : "text-white/80",
            )}
          >
            <Phone className="h-4 w-4" />
            {SITE.phone}
          </a>
          <Link
            to="/quote"
            className="inline-flex items-center rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
          >
            {t("common.getQuote")}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "lg:hidden p-2 rounded-sm",
            scrolled ? "text-navy" : "text-white",
          )}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="container-x py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-3 px-2 text-foreground font-medium border-b border-border/50 last:border-0"
                activeProps={{ className: "text-gold" }}
              >
                {t(NAV_KEYS[l.to] ?? l.label)}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between">
              <LanguageSwitcher variant="solid" />
            </div>
            <Link
              to="/quote"
              className="mt-3 inline-flex items-center justify-center rounded-sm bg-gold px-4 py-3 text-sm font-semibold text-navy"
            >
              {t("common.getQuote")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
