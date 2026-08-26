import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { SITE } from "@/lib/site";
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — PrimeVision Construction" },
      { name: "description", content: "Visit, call, message or email PrimeVision. Based in Ablekuma - Manhean, Accra, Ghana." },
      { property: "og:title", content: "Contact PrimeVision" },
      { property: "og:description", content: "Get in touch with our team." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      full_name: String(fd.get("full_name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "") || null,
      subject: String(fd.get("subject") || "") || null,
      message: String(fd.get("message") || "").trim(),
    };
    if (!payload.full_name || !payload.email || !payload.message) {
      toast.error("Please fill in your name, email and message."); return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contact_messages").insert(payload);
    setSubmitting(false);
    if (error) { toast.error("Could not send. Please try again."); return; }
    setDone(true);
    toast.success("Message sent. We'll be in touch.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <>
      <Toaster />
      <PageHero eyebrow="Contact" title="Let's talk about your project." subtitle="Visit our office, call, message us on WhatsApp, or send a note below." />
      <section className="py-20 lg:py-28">
        <div className="container-x grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Office", value: SITE.address },
              { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s+/g, "")}` },
              { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              { icon: Clock, label: "Office hours", value: SITE.hours },
            ].map((r) => (
              <div key={r.label} className="flex gap-4 p-6 border border-border bg-card">
                <div className="h-10 w-10 grid place-items-center bg-navy text-gold flex-none"><r.icon className="h-4 w-4" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.label}</div>
                  {r.href ? <a href={r.href} className="text-navy font-semibold hover:text-gold">{r.value}</a> : <div className="text-navy font-semibold">{r.value}</div>}
                </div>
              </div>
            ))}

            <div className="aspect-[16/10] overflow-hidden border border-border">
              <iframe
                title="PrimeVision office location"
                src="https://www.google.com/maps?q=Ablekuma+Manhean+Accra+Ghana&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {done ? (
            <div className="bg-card border border-border p-12 text-center h-fit">
              <CheckCircle2 className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="font-display text-3xl text-navy">Message sent.</h2>
              <p className="mt-3 text-muted-foreground">Thanks for reaching out. We'll respond shortly.</p>
              <button onClick={() => setDone(false)} className="mt-8 inline-flex items-center rounded-sm border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors">Send another</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="bg-card border border-border p-8 lg:p-10 space-y-5 h-fit">
              <h2 className="font-display text-2xl text-navy">Send us a message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field name="full_name" label="Your name *" required />
                <Field name="email" label="Email *" type="email" required />
                <Field name="phone" label="Phone" type="tel" />
                <Field name="subject" label="Subject" />
              </div>
              <div>
                <label className="text-sm font-medium text-navy mb-2 block">Message *</label>
                <textarea name="message" required rows={5} className="w-full rounded-sm border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
              </div>
              <button disabled={submitting} type="submit" className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-deep transition-colors disabled:opacity-60">
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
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