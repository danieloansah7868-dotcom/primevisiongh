import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { supabase } from "@/integrations/supabase/client";
import { Search, Loader2, MapPin, User, Briefcase, Calendar, Hammer, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const PHASES = ["Planning","Design","Approval","Site Preparation","Foundation","Structure","Roofing","Electrical","Plumbing","Finishes","Inspection","Completed"];

type ProjectRow = {
  tracking_id: string;
  name: string;
  client_name: string | null;
  project_manager: string | null;
  location: string | null;
  category: string;
  status: string;
  current_phase: string | null;
  progress: number;
  budget: string | null;
  start_date: string | null;
  estimated_completion: string | null;
  description: string | null;
  updates: Array<{ date: string; title: string; detail: string }>;
};

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Project Tracking — PrimeVision Construction" },
      { name: "description", content: "Enter your PrimeVision project tracking ID to see live progress, current phase and recent updates." },
      { property: "og:title", content: "Project Tracking" },
      { property: "og:description", content: "Track your PrimeVision project in real time." },
    ],
    links: [{ rel: "canonical", href: "/track" }],
  }),
  component: TrackPage,
});

function TrackPage() {
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [project, setProject] = useState<ProjectRow | null>(null);
  const [notFound, setNotFound] = useState(false);

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    if (!id.trim()) return;
    setLoading(true); setNotFound(false); setProject(null);
    const { data, error } = await supabase
      .from("projects")
      .select("tracking_id,name,client_name,project_manager,location,category,status,current_phase,progress,budget,start_date,estimated_completion,description,updates")
      .eq("tracking_id", id.trim().toUpperCase())
      .maybeSingle();
    setLoading(false);
    if (error) { toast.error("Lookup failed. Please try again."); return; }
    if (!data) { setNotFound(true); return; }
    setProject(data as ProjectRow);
  }

  return (
    <>
      <Toaster />
      <PageHero eyebrow="Project tracking" title="Enter your tracking ID to view progress." subtitle="No login required. Try PV-2025-001 or PV-2025-014 for a demo.">
        <form onSubmit={lookup} className="flex flex-col sm:flex-row gap-3 max-w-xl">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2" />
            <input value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. PV-2025-001" className="w-full rounded-sm bg-white/10 border border-white/20 pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-gold focus:bg-white/15" />
          </div>
          <button disabled={loading} type="submit" className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors disabled:opacity-60">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />} Track project
          </button>
        </form>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="container-x">
          {notFound && (
            <div className="max-w-xl mx-auto bg-card border border-border p-8 text-center">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-3" />
              <h2 className="font-display text-2xl text-navy">No project found</h2>
              <p className="mt-2 text-muted-foreground text-sm">Double-check your tracking ID, or contact your project manager.</p>
            </div>
          )}

          {project && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-card border border-border p-8">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-gold font-semibold mb-2">
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.tracking_id}</span>
                  </div>
                  <h2 className="font-display text-3xl text-navy">{project.name}</h2>
                  {project.description && <p className="mt-3 text-muted-foreground">{project.description}</p>}

                  <div className="mt-6">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Overall progress</span>
                      <span className="font-semibold text-navy">{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-gold to-gold-soft rounded-full transition-all" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border p-8">
                  <h3 className="font-display text-xl text-navy mb-6">Timeline</h3>
                  <ol className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {PHASES.map((p, i) => {
                      const reached = project.current_phase
                        ? PHASES.indexOf(project.current_phase) >= i
                        : (project.progress / 100) * PHASES.length > i;
                      const active = p === project.current_phase;
                      return (
                        <li key={p} className={`p-3 border text-sm flex items-center gap-2 ${active ? "border-gold bg-gold/10 text-navy font-semibold" : reached ? "border-navy/20 text-navy" : "border-border text-muted-foreground"}`}>
                          {reached ? <CheckCircle2 className="h-4 w-4 text-gold flex-none" /> : <span className="h-4 w-4 rounded-full border border-current flex-none" />}
                          {p}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="bg-card border border-border p-8">
                  <h3 className="font-display text-xl text-navy mb-6">Recent updates</h3>
                  <ul className="space-y-5">
                    {project.updates.length === 0 && <li className="text-sm text-muted-foreground">No updates posted yet.</li>}
                    {project.updates.map((u, i) => (
                      <li key={i} className="flex gap-4 pb-5 border-b border-border last:border-0 last:pb-0">
                        <div className="h-10 w-10 rounded-full bg-navy text-gold grid place-items-center flex-none"><Hammer className="h-4 w-4" /></div>
                        <div>
                          <div className="text-xs text-muted-foreground uppercase tracking-widest">{u.date}</div>
                          <div className="font-semibold text-navy mt-0.5">{u.title}</div>
                          <div className="text-sm text-muted-foreground mt-1">{u.detail}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="bg-navy text-white p-8 h-fit space-y-5">
                <div>
                  <div className="text-xs uppercase tracking-widest text-gold mb-1">Status</div>
                  <div className="font-display text-xl">{project.status}</div>
                  {project.current_phase && <div className="text-white/70 text-sm mt-1">Currently: {project.current_phase}</div>}
                </div>
                <DetailRow icon={User} label="Client" value={project.client_name} />
                <DetailRow icon={Briefcase} label="Project Manager" value={project.project_manager} />
                <DetailRow icon={MapPin} label="Location" value={project.location} />
                <DetailRow icon={Calendar} label="Started" value={project.start_date} />
                <DetailRow icon={Calendar} label="Est. completion" value={project.estimated_completion} />
                {project.budget && (
                  <div className="pt-4 border-t border-white/10">
                    <div className="text-xs uppercase tracking-widest text-gold mb-1">Contract value</div>
                    <div className="font-display text-2xl">{project.budget}</div>
                  </div>
                )}
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex gap-3">
      <Icon className="h-4 w-4 text-gold mt-0.5 flex-none" />
      <div>
        <div className="text-xs uppercase tracking-widest text-white/50">{label}</div>
        <div className="text-sm text-white mt-0.5">{value}</div>
      </div>
    </div>
  );
}