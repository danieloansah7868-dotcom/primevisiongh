import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Loader2, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote — PrimeVision Construction" },
      { name: "description", content: "Tell us about your project. We respond within one working day with next steps." },
      { property: "og:title", content: "Request a Quote" },
      { property: "og:description", content: "Get a free, no-obligation construction quote from PrimeVision." },
    ],
    links: [{ rel: "canonical", href: "/quote" }],
  }),
  component: QuotePage,
});

function QuotePage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      full_name: String(fd.get("full_name") || "").trim(),
      company: String(fd.get("company") || "") || null,
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      project_type: String(fd.get("project_type") || "").trim(),
      budget: String(fd.get("budget") || "") || null,
      location: String(fd.get("location") || "") || null,
      description: String(fd.get("description") || "").trim(),
      preferred_start_date: (String(fd.get("preferred_start_date") || "") || null) as string | null,
    };
    if (!payload.full_name || !payload.phone || !payload.email || !payload.project_type || !payload.description) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("quote_requests").insert(payload);
    setSubmitting(false);
    if (error) {
      toast.error("Could not send your request. Please try again.");
      return;
    }
    setDone(true);
    toast.success("Quote request received. We'll be in touch within one working day.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <>
      <Toaster />
      <PageHero eyebrow="Request a quote" title="Tell us about your build." subtitle="Share a few details and we'll come back within one working day." />
      <section className="py-20 lg:py-28">
        <div className="container-x grid lg:grid-cols-[1fr_360px] gap-12">
          {done ? (
            <div className="bg-card border border-border p-12 text-center">
              <CheckCircle2 className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="font-display text-3xl text-navy">Thank you.</h2>
              <p className="mt-3 text-muted-foreground">Your quote request has been received. A project manager will reach out shortly.</p>
              <button onClick={() => setDone(false)} className="mt-8 inline-flex items-center rounded-sm border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors">Submit another</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="bg-card border border-border p-8 lg:p-10 space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Field name="full_name" label="Full name *" required />
                <Field name="company" label="Company (optional)" />
                <Field name="phone" label="Phone number *" type="tel" required />
                <Field name="email" label="Email *" type="email" required />
                <Select name="project_type" label="Project type *" required options={["Residential","Commercial","Industrial","Renovation","Architectural Design","Other"]} />
                <Select name="budget" label="Estimated budget" options={["Under GH₵ 500K","GH₵ 500K – 2M","GH₵ 2M – 5M","GH₵ 5M – 10M","Above GH₵ 10M"]} />
                <Field name="location" label="Project location" />
                <Field name="preferred_start_date" label="Preferred start date" type="date" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy mb-2 block">Project description *</label>
                <textarea name="description" required rows={5} className="w-full rounded-sm border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" placeholder="Tell us about the site, size, intent, and anything else relevant." />
              </div>
              <button disabled={submitting} type="submit" className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-deep transition-colors disabled:opacity-60">
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? "Sending…" : "Submit Request"}
              </button>
            </form>
          )}

          <aside className="bg-navy text-white p-8 h-fit">
            <h3 className="font-display text-2xl mb-4">What happens next?</h3>
            <ol className="space-y-4 text-sm text-white/80">
              {[
                ["Review","We'll review your details within one working day."],
                ["Call","A project manager will call to clarify scope and site."],
                ["Proposal","We'll send a fixed-scope proposal with a clear price."],
                ["Kick-off","On your approval, we mobilise to site."],
              ].map(([t,d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="text-gold font-display text-xl flex-none">0{i+1}</span>
                  <div>
                    <div className="text-white font-semibold">{t}</div>
                    <div className="text-white/70 text-xs mt-0.5">{d}</div>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium text-navy mb-2 block">{label}</label>
      <input name={name} type={type} required={required} className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
    </div>
  );
}
function Select({ name, label, options, required }: { name: string; label: string; options: string[]; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium text-navy mb-2 block">{label}</label>
      <select name={name} required={required} defaultValue="" className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold">
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}