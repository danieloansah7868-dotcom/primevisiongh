import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Loader2, MapPin, Lock, ShoppingBag } from "lucide-react";
import { SafeImage } from "@/components/safe-image";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Design Marketplace — Buy PrimeVision Architectural Plans" },
      { name: "description", content: "Browse and purchase ready-made architectural designs, plans and 3D renders from PrimeVision's past projects in Ghana." },
      { property: "og:title", content: "PrimeVision Design Marketplace" },
      { property: "og:description", content: "Premium architectural designs and construction plans, ready to purchase." },
    ],
    links: [{ rel: "canonical", href: "/marketplace" }],
  }),
  component: MarketplacePage,
});

type Project = Tables<"projects">;

function formatGhs(n: number | null) {
  if (n == null) return "";
  return new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS", maximumFractionDigits: 0 }).format(n);
}

function MarketplacePage() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("is_for_sale", true)
        .eq("is_public", true)
        .order("updated_at", { ascending: false });
      setItems(data ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Design Marketplace"
        title="Buy ready-made architectural designs."
        subtitle="Browse previous PrimeVision works and unlock the full design files after payment to our MoMo or bank account."
      />
      <section className="py-16 lg:py-24">
        <div className="container-x">
          {loading ? (
            <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-navy" /></div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-navy/15 rounded-lg">
              <ShoppingBag className="h-10 w-10 mx-auto text-gold mb-3" />
              <h2 className="font-display text-xl text-navy">No designs listed yet</h2>
              <p className="text-muted-foreground text-sm mt-1">Check back soon — new past works are added regularly.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <Link key={p.id} to="/marketplace/$projectId" params={{ projectId: p.id }} className="group bg-card border border-border overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-secondary relative">
                    {p.cover_image_url ? (
                      <SafeImage src={p.cover_image_url} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="h-full w-full bg-navy/5 flex items-center justify-center text-navy/30 text-xs">No image</div>
                    )}
                    <div className="absolute top-3 left-3 bg-gold text-navy text-[10px] uppercase tracking-widest font-bold px-2.5 py-1">{p.category}</div>
                    <div className="absolute bottom-3 right-3 bg-navy text-white text-sm font-display px-3 py-1.5">{formatGhs(p.price_ghs ? Number(p.price_ghs) : null) || "Contact for price"}</div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-lg text-navy">{p.name}</h3>
                    {p.location && <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="h-3 w-3 text-gold" />{p.location}</div>}
                    {p.preview_summary && <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{p.preview_summary}</p>}
                    <div className="mt-auto pt-4 flex items-center justify-between text-xs text-navy font-semibold">
                      <span className="inline-flex items-center gap-1"><Lock className="h-3 w-3" /> Files unlock after payment</span>
                      <span className="text-gold">View →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}