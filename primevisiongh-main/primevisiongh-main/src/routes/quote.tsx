import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Loader2 } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a quote — PrimeVision" },
      {
        name: "description",
        content:
          "Tell us about your site in Accra or anywhere in Ghana. We reply within one working day.",
      },
      { property: "og:title", content: "Request a quote — PrimeVision" },
      {
        property: "og:description",
        content: "Tell us about your site. We reply within one working day.",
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
      <section className="pt-36 lg:pt-44 pb-24 lg:pb-32">
        <div className="container-x">
          <div className="max-w-2xl mx-auto lg:mx-0">
            <p className="eyebrow mb-6">Request a quote</p>
            <h1 className="font-display text-4xl lg:text-6xl font-medium leading-[1.08] text-balance">
              Tell us about your site.
            </h1>
            <p className="mt-7 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Write a few lines about the plot, what you want on it, and when you would like to
              start. We reply within one working day.
            </p>
          </div>

          <div className="mt-14 lg:mt-20 lg:ml-[calc(100%-75%)] max-w-2xl">
            {done ? (
              <div className="py-16 border-t border-border">
                <h2 className="font-display text-4xl font-medium">Thank you.</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">
                  Your request has been received. A project manager will call you within one working
                  day to talk about the site.
                </p>
                <button
                  onClick={() => setDone(false)}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-8 decoration-border hover:decoration-gold"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="border-t border-border pt-10">
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-9">
                  <Field name="full_name" label="Your name *" required />
                  <Field name="phone" label="Phone *" type="tel" required />
                  <Field name="email" label="Email *" type="email" required />
                  <Field name="company" label="Company" />
                  <Select
                    name="project_type"
                    label="Project type *"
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
                      "Not sure yet",
                    ]}
                  />
                  <Field
                    name="location"
                    label="Where is the site?"
                    placeholder="e.g. Oyarifa, Accra"
                  />
                  <Field name="preferred_start_date" label="Preferred start" type="date" />
                </div>
                <div className="mt-9">
                  <label className="eyebrow block mb-3" htmlFor="description">
                    The project *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={6}
                    className="w-full rounded-none border-0 border-b border-input bg-transparent px-0 py-3 text-base focus:outline-none focus:border-gold focus:ring-0 resize-none"
                    placeholder="Plot size, what you want to build, and anything we should know — access, documents, deadlines."
                  />
                </div>
                <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6">
                  <button
                    disabled={submitting}
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-navy px-8 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? "Sending…" : "Send the request"}
                  </button>
                  <p className="text-sm text-muted-foreground">
                    Or call{" "}
                    <a
                      href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                      className="underline underline-offset-4 decoration-border hover:decoration-gold"
                    >
                      {SITE.phone}
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}

            {!done && (
              <div className="mt-20 pt-10 border-t border-border">
                <p className="eyebrow mb-8">What happens next</p>
                <ol className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
                  {[
                    [
                      "Review",
                      "We read your brief and check what documents you have — title, topography, permits.",
                    ],
                    [
                      "Call",
                      "A project manager calls to clarify the scope and, if needed, visits the site.",
                    ],
                    [
                      "Proposal",
                      "You receive a written proposal with scope, programme and a clear price.",
                    ],
                    [
                      "Start",
                      "On your approval, we mobilise. You get a named contact and weekly site reports.",
                    ],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-5">
                      <span className="font-display text-lg text-muted-foreground flex-none pt-0.5">
                        0{i + 1}
                      </span>
                      <div>
                        <div className="font-medium">{t}</div>
                        <div className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                          {d}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

const inputClass =
  "w-full rounded-none border-0 border-b border-input bg-transparent px-0 py-2.5 text-base focus:outline-none focus:border-gold focus:ring-0 placeholder:text-muted-foreground/60";

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="eyebrow block mb-2" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={inputClass}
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
      <label className="eyebrow block mb-2" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className={`${inputClass} cursor-pointer`}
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
