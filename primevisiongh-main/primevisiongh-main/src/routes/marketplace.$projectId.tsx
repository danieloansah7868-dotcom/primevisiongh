import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Loader2, MapPin, ShieldCheck, ArrowLeft, Copy, CheckCircle2 } from "lucide-react";
import { PAYMENT_DETAILS, SITE } from "@/lib/site";
import { SafeImage } from "@/components/safe-image";

export const Route = createFileRoute("/marketplace/$projectId")({
  head: ({ params }) => ({
    meta: [
      { title: `Project ${params.projectId} — Design Marketplace · PrimeVision` },
      { name: "description", content: "View this PrimeVision design and unlock the full files after payment." },
    ],
  }),
  component: MarketplaceDetailPage,
});

type Project = Tables<"projects">;

function MarketplaceDetailPage() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");
  const [alreadyPurchased, setAlreadyPurchased] = useState(false);
  const [channel, setChannel] = useState<string>(PAYMENT_DETAILS.channels[0].id);
  const [form, setForm] = useState({ buyer_name: "", buyer_phone: "", payer_name: "", payment_reference: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      const [{ data: pData }, { data: u }] = await Promise.all([
        supabase.from("projects").select("*").eq("id", projectId).eq("is_for_sale", true).maybeSingle(),
        supabase.auth.getUser(),
      ]);
      setProject(pData ?? null);
      const uid = u.user?.id ?? null;
      setUserId(uid);
      setUserEmail(u.user?.email ?? "");
      setForm((f) => ({ ...f, buyer_name: (u.user?.user_metadata as { full_name?: string } | undefined)?.full_name ?? "" }));
      if (uid) {
        const { data: existing } = await supabase
          .from("purchases")
          .select("id")
          .eq("project_id", projectId)
          .eq("buyer_user_id", uid)
          .eq("status", "unlocked")
          .maybeSingle();
        setAlreadyPurchased(!!existing);
      }
      setLoading(false);
    })();
  }, [projectId]);

  const selectedChannel = useMemo(
    () => PAYMENT_DETAILS.channels.find((c) => c.id === channel) ?? PAYMENT_DETAILS.channels[0],
    [channel],
  );

  async function submit() {
    if (!userId) {
      toast.error("Please sign in to complete your purchase");
      navigate({ to: "/auth" });
      return;
    }
    if (!project) return;
    if (!form.buyer_name.trim()) return toast.error("Your full name is required");
    if (!form.payment_reference.trim()) return toast.error("Enter the transaction ID / reference from your payment");
    setSubmitting(true);
    const { error } = await supabase.from("purchases").insert({
      project_id: project.id,
      buyer_user_id: userId,
      buyer_name: form.buyer_name.trim(),
      buyer_email: userEmail,
      buyer_phone: form.buyer_phone.trim() || null,
      amount_ghs: project.price_ghs ?? 0,
      payment_channel: selectedChannel.label,
      payment_reference: form.payment_reference.trim(),
      payer_name: form.payer_name.trim() || null,
      notes: form.notes.trim() || null,
      status: "unlocked",
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Payment recorded — files unlocked");
    navigate({ to: "/portal/library" });
  }

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-navy" /></div>;
  }
  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-16 container-x text-center">
        <h1 className="font-display text-2xl text-navy">Design not available</h1>
        <p className="text-muted-foreground mt-2">This item may have been removed.</p>
        <Link to="/marketplace" className="inline-block mt-6 text-gold font-semibold">← Back to marketplace</Link>
      </div>
    );
  }

  const price = project.price_ghs ? Number(project.price_ghs) : 0;
  const priceLabel = price
    ? new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS" }).format(price)
    : "Contact for price";

  return (
    <div className="bg-light-grey min-h-screen pt-24 pb-16">
      <div className="container-x">
        <Link to="/marketplace" className="inline-flex items-center text-sm text-navy hover:text-gold mb-6"><ArrowLeft className="h-4 w-4 mr-1" />Back to marketplace</Link>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white border border-border overflow-hidden">
              <div className="aspect-[16/10] bg-secondary">
                {project.cover_image_url ? (
                  <SafeImage src={project.cover_image_url} alt={project.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-navy/30">No preview image</div>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-gold">{project.category}</div>
                    <h1 className="font-display text-2xl md:text-3xl text-navy mt-1">{project.name}</h1>
                    {project.location && <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-gold" />{project.location}</div>}
                  </div>
                  <div className="text-right">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Price</div>
                    <div className="font-display text-3xl text-navy">{priceLabel}</div>
                  </div>
                </div>
                {project.description && <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{project.description}</p>}
                {project.preview_summary && (
                  <div className="mt-6 p-4 bg-light-grey border border-border rounded">
                    <div className="text-xs uppercase tracking-widest text-gold font-bold mb-2">What you get after payment</div>
                    <p className="text-sm text-navy whitespace-pre-line">{project.preview_summary}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {alreadyPurchased ? (
              <Card className="border-gold/40 bg-gold/5">
                <CardHeader>
                  <CardTitle className="font-display text-navy flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-gold" /> You own this design</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Access your files anytime in your client library.</p>
                  <Link to="/portal/library"><Button className="w-full bg-navy text-white hover:bg-navy/90">Open My Library</Button></Link>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-navy/10 sticky top-24">
                <CardHeader>
                  <CardTitle className="font-display text-navy flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-gold" /> Pay & Unlock</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Step 1 · Choose payment channel</Label>
                    <RadioGroup value={channel} onValueChange={setChannel} className="mt-2 space-y-2">
                      {PAYMENT_DETAILS.channels.map((c) => (
                        <label key={c.id} htmlFor={`ch-${c.id}`} className="flex items-start gap-3 border border-border rounded p-3 cursor-pointer hover:border-navy">
                          <RadioGroupItem id={`ch-${c.id}`} value={c.id} className="mt-0.5" />
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-navy">{c.label}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{c.helper}</div>
                          </div>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="bg-navy text-white p-4 rounded space-y-2 text-sm">
                    <div className="text-[10px] uppercase tracking-widest text-gold font-bold">Send {priceLabel} to</div>
                    <div>
                      <div className="text-xs text-white/60">Account Name</div>
                      <div className="font-semibold">{selectedChannel.name}</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/60">{selectedChannel.label === "Cash on Visit" ? "Location" : "Number"}</div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold">{selectedChannel.number}</span>
                        {selectedChannel.id !== "cash" && (
                          <button onClick={() => copy(selectedChannel.number)} className="text-gold hover:text-white"><Copy className="h-4 w-4" /></button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Step 2 · Confirm your payment</Label>
                    <Input placeholder="Your full name" value={form.buyer_name} onChange={(e) => setForm({ ...form, buyer_name: e.target.value })} />
                    <Input placeholder="Phone number" value={form.buyer_phone} onChange={(e) => setForm({ ...form, buyer_phone: e.target.value })} />
                    <Input placeholder="Name on the paying account (if different)" value={form.payer_name} onChange={(e) => setForm({ ...form, payer_name: e.target.value })} />
                    <Input placeholder="Transaction ID / reference *" value={form.payment_reference} onChange={(e) => setForm({ ...form, payment_reference: e.target.value })} />
                    <Textarea rows={2} placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
                  </div>

                  <Button onClick={submit} disabled={submitting} className="w-full bg-gold text-navy hover:bg-gold-soft font-semibold">
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm Payment & Unlock Files"}
                  </Button>
                  {!userId && <p className="text-xs text-muted-foreground text-center">You'll be asked to sign in before confirming.</p>}
                  <p className="text-[11px] text-muted-foreground">By confirming, you agree that {SITE.short} may verify your payment. Submitting a false reference will revoke access.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}