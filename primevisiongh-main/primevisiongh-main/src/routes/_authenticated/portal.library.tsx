import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Loader2, Download, ShoppingBag, FileText, CheckCircle2, Calendar, Hash, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/portal/library")({
  head: () => ({ meta: [{ title: "My Library · PrimeVision" }, { name: "robots", content: "noindex" }] }),
  component: LibraryPage,
});

type Purchase = Tables<"purchases">;
type Project = Tables<"projects">;
type DesignFile = { name: string; path: string; size?: number };

function LibraryPage() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<{ purchase: Purchase; project: Project | null }[]>([]);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      const uid = u.user?.id;
      if (!uid) return setLoading(false);
      const { data: purchases } = await supabase
        .from("purchases")
        .select("*")
        .eq("buyer_user_id", uid)
        .eq("status", "unlocked")
        .order("created_at", { ascending: false });
      const ids = (purchases ?? []).map((p) => p.project_id);
      const { data: projects } = ids.length
        ? await supabase.from("projects").select("*").in("id", ids)
        : { data: [] as Project[] };
      setRows(
        (purchases ?? []).map((purchase) => ({
          purchase,
          project: (projects ?? []).find((pr) => pr.id === purchase.project_id) ?? null,
        })),
      );
      setLoading(false);
    })();
  }, []);

  async function download(path: string, name: string) {
    const { data, error } = await supabase.storage.from("design-files").createSignedUrl(path, 300);
    if (error || !data?.signedUrl) return toast.error(error?.message ?? "Could not generate link");
    const a = document.createElement("a");
    a.href = data.signedUrl;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-navy" /></div>;
  }

  return (
    <div className="bg-light-grey min-h-screen pt-24 pb-16">
      <div className="container-x">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-gold font-semibold">Client portal</p>
            <h1 className="font-display text-3xl md:text-4xl text-navy mt-1">My Design Library</h1>
            <p className="text-muted-foreground mt-2 text-sm">Download the design files for every project you've purchased.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/portal"><Button variant="outline">My Projects</Button></Link>
            <Link to="/marketplace"><Button className="bg-navy text-white hover:bg-navy/90">Browse Marketplace</Button></Link>
          </div>
        </div>

        {rows.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-navy/15 rounded-lg bg-white">
            <ShoppingBag className="h-10 w-10 mx-auto text-gold mb-3" />
            <h2 className="font-display text-xl text-navy">No purchases yet</h2>
            <p className="text-muted-foreground text-sm mt-1">Browse the marketplace to buy your first design.</p>
            <Link to="/marketplace"><Button className="mt-4 bg-gold text-navy hover:bg-gold-soft">Open Marketplace</Button></Link>
          </div>
        ) : (
          <div className="space-y-6">
            {rows.map(({ purchase, project }) => {
              const files = ((project?.design_files as unknown as DesignFile[]) ?? []);
              return (
                <div key={purchase.id} className="bg-white border border-border rounded-lg overflow-hidden">
                  <div className="p-5 border-b border-border">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-lg text-navy">{project?.name ?? "Project"}</h2>
                        <span className="inline-flex items-center gap-1 mt-2 text-[11px] uppercase tracking-widest font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          <CheckCircle2 className="h-3 w-3" /> {purchase.status}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">Amount paid</div>
                        <div className="font-display text-navy">GH₵ {Number(purchase.amount_ghs).toLocaleString()}</div>
                      </div>
                    </div>
                    <dl className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
                      <div className="flex items-start gap-2">
                        <Hash className="h-3.5 w-3.5 text-gold mt-0.5" />
                        <div className="min-w-0">
                          <dt className="uppercase tracking-widest text-muted-foreground">Reference</dt>
                          <dd className="text-navy font-mono truncate">{purchase.payment_reference}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CreditCard className="h-3.5 w-3.5 text-gold mt-0.5" />
                        <div className="min-w-0">
                          <dt className="uppercase tracking-widest text-muted-foreground">Channel</dt>
                          <dd className="text-navy">{purchase.payment_channel}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Calendar className="h-3.5 w-3.5 text-gold mt-0.5" />
                        <div className="min-w-0">
                          <dt className="uppercase tracking-widest text-muted-foreground">Unlocked</dt>
                          <dd className="text-navy">{new Date(purchase.unlocked_at ?? purchase.created_at).toLocaleString()}</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                  <ul className="divide-y divide-border">
                    {files.length === 0 && (
                      <li className="p-5 text-sm text-muted-foreground">Files are being prepared — please contact us if not available within 24 hours.</li>
                    )}
                    {files.map((f) => (
                      <li key={f.path} className="p-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText className="h-4 w-4 text-gold flex-shrink-0" />
                          <span className="text-sm text-navy truncate">{f.name}</span>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => download(f.path, f.name)}>
                          <Download className="h-4 w-4 mr-1" /> Download
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}