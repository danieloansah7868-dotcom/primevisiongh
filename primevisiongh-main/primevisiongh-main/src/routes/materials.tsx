import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/page-hero";
import { supabase } from "@/integrations/supabase/client";
import { ArrowDown, ArrowUp, Minus, Search, TrendingUp, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/materials")({
  head: () => ({
    meta: [
      { title: "Ghana Building Material Prices — PrimeVision" },
      { name: "description", content: "Live average market prices for cement, iron rods, sand, blocks, tiles, roofing sheets and more across Ghana. Updated regularly." },
      { property: "og:title", content: "Ghana Building Material Price Tracker" },
      { property: "og:description", content: "Track current construction material prices in Ghana Cedis." },
    ],
    links: [{ rel: "canonical", href: "/materials" }],
  }),
  component: MaterialsPage,
});

type Row = {
  id: string;
  category: string;
  name: string;
  brand: string | null;
  unit: string;
  price_ghs: number;
  previous_price_ghs: number | null;
  availability: string;
  typical_uses: string | null;
  updated_at: string;
};

function fmt(n: number) {
  return new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS", maximumFractionDigits: 2 }).format(n);
}

function MaterialsPage() {
  const { t, i18n } = useTranslation();
  const localeTag = i18n.resolvedLanguage === "fr" ? "fr-FR" : "en-GH";
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<"category" | "priceAsc" | "priceDesc" | "recent">("category");

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("material_prices").select("*").order("sort_order");
    setRows((data as Row[]) || []);
    setLoading(false);
  };
  useEffect(() => { void load(); }, []);

  const categories = useMemo(() => [t("materials.all"), ...Array.from(new Set(rows.map((r) => r.category)))], [rows, t]);
  const filtered = useMemo(() => {
    let list = rows.filter((r) => (cat === "All" || cat === t("materials.all") || r.category === cat));
    if (q) {
      const s = q.toLowerCase();
      list = list.filter((r) => r.name.toLowerCase().includes(s) || (r.brand || "").toLowerCase().includes(s) || r.category.toLowerCase().includes(s));
    }
    if (sort === "priceAsc") list = [...list].sort((a, b) => a.price_ghs - b.price_ghs);
    if (sort === "priceDesc") list = [...list].sort((a, b) => b.price_ghs - a.price_ghs);
    if (sort === "recent") list = [...list].sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    return list;
  }, [rows, cat, q, sort]);

  const lastUpdated = rows[0]?.updated_at ? new Date(Math.max(...rows.map((r) => new Date(r.updated_at).getTime()))) : null;

  return (
    <>
      <PageHero
        eyebrow={t("materials.eyebrow")}
        title={t("materials.title")}
        subtitle={t("materials.subtitle")}
      />
      <section className="py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-3 justify-between mb-6">
            <div className="text-sm text-muted-foreground inline-flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-gold" />
              {lastUpdated ? <>{t("materials.lastUpdated")} <strong className="text-navy ml-1">{lastUpdated.toLocaleString(localeTag)}</strong></> : t("common.loading")}
              <button onClick={load} className="ml-2 inline-flex items-center gap-1 text-navy hover:text-gold">
                <RefreshCw className="h-3.5 w-3.5" /> {t("common.refresh")}
              </button>
            </div>
            <Link to="/cost-calculator" className="text-sm rounded-sm bg-navy text-white px-4 py-2 hover:bg-navy-deep">{t("materials.useInCalc")}</Link>
          </div>

          <div className="grid md:grid-cols-[1fr_200px_200px] gap-3 mb-6">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("materials.searchPh")}
                className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-gold">
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-gold">
              <option value="category">{t("materials.sortCat")}</option>
              <option value="priceAsc">{t("materials.sortAsc")}</option>
              <option value="priceDesc">{t("materials.sortDesc")}</option>
              <option value="recent">{t("materials.sortRecent")}</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading && Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-32 rounded-sm bg-secondary/50 animate-pulse" />
            ))}
            {!loading && filtered.length === 0 && (
              <div className="col-span-full text-center text-muted-foreground py-12">{t("materials.empty")}</div>
            )}
            {filtered.map((r) => {
              const prev = r.previous_price_ghs ?? r.price_ghs;
              const diff = r.price_ghs - prev;
              const pct = prev > 0 ? (diff / prev) * 100 : 0;
              const trend = diff > 0 ? "up" : diff < 0 ? "down" : "stable";
              return (
                <article key={r.id} className="bg-card border border-border p-5 hover:border-gold/60 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-semibold tracking-wider text-gold uppercase">{r.category}</div>
                      <h3 className="font-display text-navy text-lg leading-tight mt-0.5">{r.name}</h3>
                      {r.brand && <div className="text-xs text-muted-foreground mt-0.5">{t("materials.brand")} {r.brand}</div>}
                    </div>
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-sm ${trend === "up" ? "bg-red-50 text-red-700" : trend === "down" ? "bg-green-50 text-green-700" : "bg-secondary text-muted-foreground"}`}>
                      {trend === "up" ? <ArrowUp className="h-3 w-3" /> : trend === "down" ? <ArrowDown className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                      {pct === 0 ? t("materials.stable") : `${pct > 0 ? "+" : ""}${pct.toFixed(1)}%`}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <div className="font-display text-2xl text-navy">{fmt(r.price_ghs)}</div>
                    <div className="text-xs text-muted-foreground">/ {r.unit}</div>
                  </div>
                  {r.previous_price_ghs && r.previous_price_ghs !== r.price_ghs && (
                    <div className="text-[11px] text-muted-foreground mt-0.5">{t("materials.was")} {fmt(r.previous_price_ghs)}</div>
                  )}
                  {r.typical_uses && <p className="text-xs text-muted-foreground mt-3 line-clamp-2">{r.typical_uses}</p>}
                  <div className="mt-3 text-[10px] text-muted-foreground">{t("materials.updated")} {new Date(r.updated_at).toLocaleDateString(localeTag)}</div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-sm border border-gold/40 bg-gold/5 p-5 text-sm text-navy">
            {t("materials.disclaimer")} <Link to="/contact" className="underline">{t("materials.contactUs")}</Link> {t("materials.forQuote")}
          </div>
        </div>
      </section>
    </>
  );
}
