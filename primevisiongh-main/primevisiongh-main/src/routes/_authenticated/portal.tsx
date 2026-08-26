import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Building2, CalendarDays, MapPin, LogOut, ArrowRight, Loader2 } from "lucide-react";
import { SafeImage } from "@/components/safe-image";

export const Route = createFileRoute("/_authenticated/portal")({
  head: () => ({ meta: [{ title: "Client Portal · PrimeVision" }] }),
  component: PortalPage,
});

type Project = Tables<"projects">;
type Profile = Tables<"profiles">;

function PortalPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: userRes } = await supabase.auth.getUser();
      const uid = userRes.user?.id;
      if (!uid) return;
      const [{ data: p }, { data: pr }] = await Promise.all([
        supabase.from("profiles").select("*").eq("user_id", uid).maybeSingle(),
        supabase.from("projects").select("*").eq("client_user_id", uid).order("updated_at", { ascending: false }),
      ]);
      setProfile(p);
      setProjects(pr ?? []);
      setLoading(false);
    })();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  }

  return (
    <div className="bg-light-grey min-h-screen pt-24 pb-16">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-gold font-semibold">Client Portal</p>
            <h1 className="font-display text-3xl md:text-4xl text-navy mt-1">
              Welcome{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}
            </h1>
            <p className="text-muted-foreground mt-2 text-sm">
              Your secure dashboard for tracking active projects with PrimeVision.
            </p>
          </div>
          <div className="flex gap-2">
            <Link to="/portal/library"><Button variant="outline" className="border-navy/20 text-navy">My Library</Button></Link>
            <Button onClick={signOut} variant="outline" className="border-navy/20 text-navy">
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading your projects…
          </div>
        ) : projects.length === 0 ? (
          <Card className="border-dashed border-navy/20">
            <CardContent className="p-10 text-center">
              <Building2 className="mx-auto h-10 w-10 text-gold mb-3" />
              <h2 className="font-display text-xl text-navy">No projects linked yet</h2>
              <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
                Once our team links your contract to this account, your project will appear here with live phases, photos and milestones.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/quote"><Button className="bg-gold text-navy hover:bg-gold-soft">Request a Quote</Button></Link>
                <Link to="/track"><Button variant="outline">Use Tracking ID</Button></Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.id} className="overflow-hidden border-navy/10 hover:shadow-lg transition">
                {p.cover_image_url && (
                  <div className="aspect-[16/9] overflow-hidden bg-navy/5">
                    <SafeImage src={p.cover_image_url} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="font-display text-navy text-lg">{p.name}</CardTitle>
                    <Badge variant="secondary" className="bg-gold/15 text-navy border border-gold/30">{p.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    {p.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{p.location}</span>}
                    {p.estimated_completion && <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" />Est. {new Date(p.estimated_completion).toLocaleDateString()}</span>}
                  </div>
                  {p.current_phase && <p className="text-sm text-navy/80"><span className="font-medium">Current phase:</span> {p.current_phase}</p>}
                  <div>
                    <div className="flex justify-between text-xs mb-1 text-muted-foreground">
                      <span>Progress</span><span>{p.progress}%</span>
                    </div>
                    <Progress value={p.progress} className="h-2" />
                  </div>
                  <div className="pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-muted-foreground">ID: {p.tracking_id}</span>
                      <Link to="/track">
                        <Button variant="ghost" className="text-navy hover:text-gold p-0 h-auto">
                          View full updates <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}