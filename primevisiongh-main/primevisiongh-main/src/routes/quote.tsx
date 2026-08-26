import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/site";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote — PrimeVision" },
      {
        name: "description",
        content:
          "Tell us about your site and what you plan to build. We respond within one working day.",
      },
      { property: "og:title", content: "Request a Quote — PrimeVision" },
      {
        property: "og:description",
        content: "Tell us about your build. We reply within one working day.",
      },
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
    if (
      !payload.full_name ||
      !payload.phone ||
      !payload.email ||
      !payload.project_type ||
      !payload.description
    ) {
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
      <section className="pt-36 lg:pt-52 pb-24 lg:pb-36">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-[13px] text-copper">Request a quote</p>
            <h1 className="mt-5 max-w-xl font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
              Tell us about your build.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              A few details about your site and plans. We read every request and reply within one
              working day.
            </p>

            {done ? (
              <div className="mt-14 border-t border-border pt-12">
                <h2 className="font-display text-3xl lg:text-4xl text-ink">Thank you.</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  Your request has been received. A project manager will be in touch within one
                  working day.
                </p>
                <button
                  onClick={() => setDone(false)}
                  className="mt-8 inline-flex min-h-[2.75rem] items-center text-sm text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-14 space-y-10">
                <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  <Field name="full_name" label="Full name" required />
                  <Field name="company" label="Company (optional)" />
                  <Field name="phone" label="Phone" type="tel" required />
                  <Field name="email" label="Email" type="email" required />
                  <Select
                    name="project_type"
                    label="Project type"
                    required
                    options={[
                      "Residential",
                      "Commercial",
                      "Industrial",
                      "Renovation",
                      "Architectural Design",
                      "Other",
                    ]}
                  />
                  <Select
                    name="budget"
                    label="Estimated budget"
                    options={[
                      "Under GH₵ 500K",
                      "GH₵ 500K – 2M",
                      "GH₵ 2M – 5M",
                      "GH₵ 5M – 10M",
                      "Above GH₵ 10M",
                    ]}
                  />
                  <Field name="location" label="Project location" />
                  <Field name="preferred_start_date" label="Preferred start date" type="date" />
                </div>

                <div>
                  <label className="mb-2 block text-xs text-muted-foreground">
                    Project description <span className="text-copper">*</span>
                  </label>
                  <textarea
                    name="description"
                    required
                    rows={5}
                    placeholder="The site, the size, and what you plan to build."
                    className="w-full resize-y rounded-none border-0 border-b border-input bg-transparent px-0 py-2.5 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <button
                    disabled={submitting}
                    type="submit"
                    className="inline-flex min-h-[3.25rem] items-center gap-2 bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? "Sending…" : "Send request"}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Or call {SITE.phone} — Ablekuma · Accra
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9 lg:border-l lg:border-border lg:pl-10">
            <h2 className="font-display text-xl text-ink">What happens next</h2>
            <ol className="mt-6">
              {[
                ["Review", "We read your brief and check the site location."],
                ["Call", "A project manager calls to clarify scope."],
                ["Proposal", "We send a proposal with a clear price."],
                ["Start", "On your approval, we mobilise to site."],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-5 border-b border-border py-5 last:border-b-0">
                  <span className="font-display text-sm text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
              <p>
                <a
                  href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                  className="text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                >
                  {SITE.phone}
                </a>
              </p>
              <p>
                <a
                  href={`${SITE.whatsappLink}?text=${encodeURIComponent("Hello PrimeVision, I'd like to discuss a project.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                >
                  WhatsApp {SITE.whatsapp}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-ink underline decoration-copper decoration-1 underline-offset-[6px] hover:text-copper transition-colors"
                >
                  {SITE.email}
                </a>
              </p>
              <p className="leading-relaxed text-muted-foreground">{SITE.address}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-muted-foreground">
        {label} {required && <span className="text-copper">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-none border-0 border-b border-input bg-transparent px-0 py-2.5 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-ink focus:outline-none"
      />
    </div>
  );
}

function Select({
  name,
  label,
  options,
  required,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-muted-foreground">
        {label} {required && <span className="text-copper">*</span>}
      </label>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full appearance-none rounded-none border-0 border-b border-input bg-transparent px-0 py-2.5 text-base text-foreground focus:border-ink focus:outline-none"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
