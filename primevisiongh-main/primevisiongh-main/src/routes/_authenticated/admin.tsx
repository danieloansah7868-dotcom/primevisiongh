import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, ShieldCheck, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard · PrimeVision" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

type Project = Tables<"projects">;
type Quote = Tables<"quote_requests">;
type Contact = Tables<"contact_messages">;
type Profile = Tables<"profiles">;
type Material = Tables<"material_prices">;

const STATUSES = ["Planning", "In Progress", "On Hold", "Completed"] as const;
const CATEGORIES = ["Residential", "Commercial", "Industrial", "Renovation", "Architecture"] as const;
const QUOTE_STATUSES = ["new", "reviewing", "quoted", "accepted", "declined"] as const;

type DesignFile = { name: string; path: string; size?: number };

function AdminPage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [anyAdmin, setAnyAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      const uid = u.user?.id;
      if (!uid) { navigate({ to: "/auth" }); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", uid);
      const admin = !!roles?.some((r) => r.role === "admin");
      setIsAdmin(admin);
      if (!admin) {
        // can we see ANY admin row? if not, offer to claim
        const { data: anyAdminRows } = await supabase.from("user_roles").select("user_id").eq("role", "admin").limit(1);
        setAnyAdmin((anyAdminRows ?? []).length > 0);
      }
      setChecking(false);
    })();
  }, [navigate]);

  async function claimAdmin() {
    const { data, error } = await supabase.rpc("claim_first_admin");
    if (error) { toast.error(error.message); return; }
    if (data) { toast.success("You are now an admin"); setIsAdmin(true); }
    else toast.error("An admin already exists. Ask them to grant you access.");
  }

  if (checking) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-navy" /></div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-light-grey pt-24 pb-16">
        <div className="container-x max-w-xl">
          <Card className="border-navy/10">
            <CardHeader>
              <CardTitle className="font-display text-navy flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-gold" /> Admin Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Your account does not have admin privileges.
                {anyAdmin === false && " No admin has been set up yet — you can claim the first admin role for this workspace."}
              </p>
              {anyAdmin === false && (
                <Button onClick={claimAdmin} className="bg-gold text-navy hover:bg-gold-soft">Claim first admin</Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

function AdminDashboard() {
  return (
    <div className="bg-light-grey min-h-screen pt-24 pb-16">
      <div className="container-x">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.18em] text-gold font-semibold">Administration</p>
          <h1 className="font-display text-3xl md:text-4xl text-navy mt-1">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2 text-sm">Manage projects, quotes, contact messages and client accounts.</p>
        </div>

        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="bg-white border border-navy/10">
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="quotes">Quotes</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="materials">Material Prices</TabsTrigger>
          </TabsList>

          <TabsContent value="projects"><ProjectsAdmin /></TabsContent>
          <TabsContent value="quotes"><QuotesAdmin /></TabsContent>
          <TabsContent value="contacts"><ContactsAdmin /></TabsContent>
          <TabsContent value="clients"><ClientsAdmin /></TabsContent>
          <TabsContent value="materials"><MaterialsAdmin /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

/* ---------------- Projects ---------------- */

function emptyProject(): Partial<Project> {
  return {
    name: "",
    tracking_id: "",
    category: "Residential",
    status: "Planning",
    progress: 0,
    is_public: true,
    location: "",
    client_name: "",
    current_phase: "",
    description: "",
    cover_image_url: "",
    budget: "",
    client_user_id: null,
    is_for_sale: false,
    price_ghs: null,
    preview_summary: "",
    design_files: [],
  };
}

function ProjectsAdmin() {
  const [items, setItems] = useState<Project[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);

  async function load() {
    setLoading(true);
    const [{ data: pr }, { data: pf }] = await Promise.all([
      supabase.from("projects").select("*").order("updated_at", { ascending: false }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    ]);
    setItems(pr ?? []);
    setProfiles(pf ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!editing) return;
    const payload = { ...editing };
    if (payload.client_user_id === ("none" as unknown as string)) payload.client_user_id = null;
    if (!payload.name || !payload.tracking_id) { toast.error("Name and Tracking ID are required"); return; }
    const { id, ...rest } = payload as Project;
    if (id) {
      const { error } = await supabase.from("projects").update(rest).eq("id", id);
      if (error) return toast.error(error.message);
      toast.success("Project updated");
    } else {
      const { error } = await supabase.from("projects").insert(rest as Project);
      if (error) return toast.error(error.message);
      toast.success("Project created");
    }
    setEditing(null);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this project?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  }

  return (
    <Card className="border-navy/10">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-display text-navy">Projects ({items.length})</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={load}><RefreshCw className="h-4 w-4" /></Button>
          <Button size="sm" className="bg-navy text-white hover:bg-navy/90" onClick={() => setEditing(emptyProject())}>
            <Plus className="h-4 w-4 mr-1" /> New project
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tracking</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((p) => {
                  const client = profiles.find((pr) => pr.user_id === p.client_user_id);
                  return (
                    <TableRow key={p.id}>
                      <TableCell className="font-mono text-xs">{p.tracking_id}</TableCell>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell><Badge variant="outline">{p.category}</Badge></TableCell>
                      <TableCell><Badge className="bg-gold/15 text-navy border border-gold/30">{p.status}</Badge></TableCell>
                      <TableCell>{p.progress}%</TableCell>
                      <TableCell className="text-xs">{client?.full_name ?? p.client_name ?? <span className="text-muted-foreground">—</span>}</TableCell>
                      <TableCell className="text-right">
                        <Button size="icon" variant="ghost" onClick={() => setEditing(p)}><Pencil className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => remove(p.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {items.length === 0 && (
                  <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No projects yet</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-navy">{editing?.id ? "Edit project" : "New project"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name *"><Input value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="Tracking ID *"><Input value={editing.tracking_id ?? ""} onChange={(e) => setEditing({ ...editing, tracking_id: e.target.value })} placeholder="PV-2026-001" /></Field>
              <Field label="Category">
                <Select value={editing.category ?? "Residential"} onValueChange={(v) => setEditing({ ...editing, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Status">
                <Select value={editing.status ?? "Planning"} onValueChange={(v) => setEditing({ ...editing, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Progress %"><Input type="number" min={0} max={100} value={editing.progress ?? 0} onChange={(e) => setEditing({ ...editing, progress: Number(e.target.value) })} /></Field>
              <Field label="Budget"><Input value={editing.budget ?? ""} onChange={(e) => setEditing({ ...editing, budget: e.target.value })} placeholder="GH₵ 1.0M" /></Field>
              <Field label="Location"><Input value={editing.location ?? ""} onChange={(e) => setEditing({ ...editing, location: e.target.value })} /></Field>
              <Field label="Current phase"><Input value={editing.current_phase ?? ""} onChange={(e) => setEditing({ ...editing, current_phase: e.target.value })} /></Field>
              <Field label="Client name (display)"><Input value={editing.client_name ?? ""} onChange={(e) => setEditing({ ...editing, client_name: e.target.value })} /></Field>
              <Field label="Assign client account">
                <Select value={editing.client_user_id ?? "none"} onValueChange={(v) => setEditing({ ...editing, client_user_id: v === "none" ? null : v })}>
                  <SelectTrigger><SelectValue placeholder="Unassigned" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">— Unassigned —</SelectItem>
                    {profiles.map((pr) => (
                      <SelectItem key={pr.user_id} value={pr.user_id}>
                        {pr.full_name || "(no name)"} {pr.company ? `· ${pr.company}` : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Estimated completion"><Input type="date" value={editing.estimated_completion ?? ""} onChange={(e) => setEditing({ ...editing, estimated_completion: e.target.value || null })} /></Field>
              <Field label="Start date"><Input type="date" value={editing.start_date ?? ""} onChange={(e) => setEditing({ ...editing, start_date: e.target.value || null })} /></Field>
              <Field label="Cover image URL" className="md:col-span-2"><Input value={editing.cover_image_url ?? ""} onChange={(e) => setEditing({ ...editing, cover_image_url: e.target.value })} /></Field>
              <Field label="Description" className="md:col-span-2"><Textarea rows={3} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
              <Field label="Public tracking" className="md:col-span-2">
                <Select value={String(editing.is_public ?? true)} onValueChange={(v) => setEditing({ ...editing, is_public: v === "true" })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Public — visible via tracking ID lookup</SelectItem>
                    <SelectItem value="false">Private — client portal only</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Sell design files" className="md:col-span-2">
                <Select value={String(editing.is_for_sale ?? false)} onValueChange={(v) => setEditing({ ...editing, is_for_sale: v === "true" })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="false">Not for sale — portfolio only</SelectItem>
                    <SelectItem value="true">Available in marketplace</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Price (GH₵)"><Input type="number" min={0} step="0.01" value={editing.price_ghs ?? ""} onChange={(e) => setEditing({ ...editing, price_ghs: e.target.value === "" ? null : Number(e.target.value) })} /></Field>
              <Field label="What buyers get (preview summary)" className="md:col-span-2">
                <Textarea rows={2} value={editing.preview_summary ?? ""} onChange={(e) => setEditing({ ...editing, preview_summary: e.target.value })} placeholder="e.g. Full architectural drawings (PDF), 3D renders (JPG), BoQ (XLSX)" />
              </Field>
              {editing.id && (
                <Field label="Design files (unlocked after purchase)" className="md:col-span-2">
                  <DesignFilesManager
                    projectId={editing.id}
                    files={(editing.design_files as unknown as DesignFile[]) ?? []}
                    onChange={(files) => setEditing({ ...editing, design_files: files as unknown as Project["design_files"] })}
                  />
                </Field>
              )}
              {!editing.id && (
                <p className="md:col-span-2 text-xs text-muted-foreground">Save the project first, then re-open it to upload design files.</p>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button className="bg-navy text-white hover:bg-navy/90" onClick={save}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function DesignFilesManager({ projectId, files, onChange }: { projectId: string; files: DesignFile[]; onChange: (files: DesignFile[]) => void }) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const list = e.target.files;
    if (!list || list.length === 0) return;
    setUploading(true);
    const next: DesignFile[] = [...files];
    for (const file of Array.from(list)) {
      const safe = file.name.replace(/[^a-zA-Z0-9._-]+/g, "_");
      const path = `${projectId}/${Date.now()}-${safe}`;
      const { error } = await supabase.storage.from("design-files").upload(path, file, { upsert: false });
      if (error) { toast.error(`${file.name}: ${error.message}`); continue; }
      next.push({ name: file.name, path, size: file.size });
    }
    // Persist immediately to projects.design_files so storage RLS can resolve buyers
    const { error: upErr } = await supabase.from("projects").update({ design_files: next as unknown as Project["design_files"] }).eq("id", projectId);
    if (upErr) toast.error(upErr.message);
    else toast.success("Files uploaded");
    onChange(next);
    setUploading(false);
    e.target.value = "";
  }

  async function removeFile(path: string) {
    if (!confirm("Remove this file?")) return;
    await supabase.storage.from("design-files").remove([path]);
    const next = files.filter((f) => f.path !== path);
    await supabase.from("projects").update({ design_files: next as unknown as Project["design_files"] }).eq("id", projectId);
    onChange(next);
  }

  return (
    <div className="space-y-2">
      <input type="file" multiple onChange={handleUpload} disabled={uploading} className="block w-full text-xs file:mr-3 file:px-3 file:py-1.5 file:bg-navy file:text-white file:border-0 file:rounded file:cursor-pointer" />
      {uploading && <div className="text-xs text-muted-foreground flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Uploading…</div>}
      <ul className="divide-y divide-border border border-border rounded">
        {files.length === 0 && <li className="px-3 py-2 text-xs text-muted-foreground">No files yet</li>}
        {files.map((f) => (
          <li key={f.path} className="px-3 py-2 text-xs flex items-center justify-between gap-2">
            <span className="truncate">{f.name}</span>
            <button type="button" onClick={() => removeFile(f.path)} className="text-destructive hover:underline">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Quotes ---------------- */

function QuotesAdmin() {
  const [items, setItems] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from("quote_requests").select("*").order("created_at", { ascending: false });
    setItems(data ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase.from("quote_requests").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    setItems((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    toast.success("Status updated");
  }

  async function remove(id: string) {
    if (!confirm("Delete this quote request?")) return;
    const { error } = await supabase.from("quote_requests").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setItems((prev) => prev.filter((q) => q.id !== id));
  }

  return (
    <Card className="border-navy/10">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-display text-navy">Quote requests ({items.length})</CardTitle>
        <Button variant="outline" size="sm" onClick={load}><RefreshCw className="h-4 w-4" /></Button>
      </CardHeader>
      <CardContent>
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <div className="space-y-3">
            {items.map((q) => (
              <div key={q.id} className="border border-navy/10 rounded-lg p-4 bg-white">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-navy">{q.full_name} {q.company && <span className="text-muted-foreground font-normal">· {q.company}</span>}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{q.email} · {q.phone} · {new Date(q.created_at).toLocaleDateString()}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={q.status} onValueChange={(v) => updateStatus(q.id, v)}>
                      <SelectTrigger className="h-8 w-32 text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>{QUOTE_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                    </Select>
                    <Button size="icon" variant="ghost" onClick={() => remove(q.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-2 mt-3 text-xs">
                  <div><span className="text-muted-foreground">Type:</span> {q.project_type}</div>
                  <div><span className="text-muted-foreground">Budget:</span> {q.budget ?? "—"}</div>
                  <div><span className="text-muted-foreground">Location:</span> {q.location ?? "—"}</div>
                </div>
                <p className="text-sm text-navy/80 mt-3 whitespace-pre-wrap">{q.description}</p>
              </div>
            ))}
            {items.length === 0 && <p className="text-center text-muted-foreground py-8">No quote requests yet</p>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------------- Contacts ---------------- */

function ContactsAdmin() {
  const [items, setItems] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    setItems(data ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setItems((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <Card className="border-navy/10">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-display text-navy">Contact messages ({items.length})</CardTitle>
        <Button variant="outline" size="sm" onClick={load}><RefreshCw className="h-4 w-4" /></Button>
      </CardHeader>
      <CardContent>
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <div className="space-y-3">
            {items.map((c) => (
              <div key={c.id} className="border border-navy/10 rounded-lg p-4 bg-white">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-navy">{c.full_name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{c.email}{c.phone && ` · ${c.phone}`} · {new Date(c.created_at).toLocaleDateString()}</div>
                    {c.subject && <div className="text-sm mt-1 text-navy/80"><span className="font-medium">Subject:</span> {c.subject}</div>}
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={`mailto:${c.email}`}><Button size="sm" variant="outline">Reply</Button></a>
                    <Button size="icon" variant="ghost" onClick={() => remove(c.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </div>
                <p className="text-sm text-navy/80 mt-3 whitespace-pre-wrap">{c.message}</p>
              </div>
            ))}
            {items.length === 0 && <p className="text-center text-muted-foreground py-8">No messages yet</p>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------------- Clients ---------------- */

type RoleRow = { user_id: string; role: "admin" | "client" };

function ClientsAdmin() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [roles, setRoles] = useState<RoleRow[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [{ data: pf }, { data: rs }, { data: pr }] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id, role"),
      supabase.from("projects").select("*"),
    ]);
    setProfiles(pf ?? []);
    setRoles((rs ?? []) as RoleRow[]);
    setProjects(pr ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  const projectsByClient = useMemo(() => {
    const m = new Map<string, Project[]>();
    projects.forEach((p) => {
      if (!p.client_user_id) return;
      const arr = m.get(p.client_user_id) ?? [];
      arr.push(p);
      m.set(p.client_user_id, arr);
    });
    return m;
  }, [projects]);

  async function toggleAdmin(userId: string, makeAdmin: boolean) {
    if (makeAdmin) {
      const { error } = await supabase.from("user_roles").insert({ user_id: userId, role: "admin" });
      if (error) return toast.error(error.message);
    } else {
      if (!confirm("Revoke admin role for this user?")) return;
      const { error } = await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", "admin");
      if (error) return toast.error(error.message);
    }
    toast.success("Updated");
    load();
  }

  async function assignProject(projectId: string, userId: string) {
    const client_user_id = userId === "none" ? null : userId;
    const { error } = await supabase.from("projects").update({ client_user_id }).eq("id", projectId);
    if (error) return toast.error(error.message);
    toast.success("Project assignment updated");
    load();
  }

  return (
    <Card className="border-navy/10">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-display text-navy">Client accounts ({profiles.length})</CardTitle>
        <Button variant="outline" size="sm" onClick={load}><RefreshCw className="h-4 w-4" /></Button>
      </CardHeader>
      <CardContent>
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Projects</TableHead>
                    <TableHead>Admin</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profiles.map((p) => {
                    const isAdmin = roles.some((r) => r.user_id === p.user_id && r.role === "admin");
                    const count = projectsByClient.get(p.user_id)?.length ?? 0;
                    return (
                      <TableRow key={p.user_id}>
                        <TableCell className="font-medium">{p.full_name || "—"}</TableCell>
                        <TableCell>{p.company || "—"}</TableCell>
                        <TableCell>{p.phone || "—"}</TableCell>
                        <TableCell>{count}</TableCell>
                        <TableCell>
                          <Button size="sm" variant={isAdmin ? "default" : "outline"} className={isAdmin ? "bg-gold text-navy hover:bg-gold-soft" : ""} onClick={() => toggleAdmin(p.user_id, !isAdmin)}>
                            {isAdmin ? "Admin" : "Make admin"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {profiles.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No clients yet</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            <div>
              <h3 className="font-display text-navy text-lg mb-3">Assign projects to clients</h3>
              <div className="grid gap-2">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-3 border border-navy/10 rounded-lg p-3 bg-white">
                    <div className="min-w-0">
                      <div className="font-medium text-navy truncate">{p.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">{p.tracking_id}</div>
                    </div>
                    <Select value={p.client_user_id ?? "none"} onValueChange={(v) => assignProject(p.id, v)}>
                      <SelectTrigger className="w-64 h-9 text-sm"><SelectValue placeholder="Unassigned" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">— Unassigned —</SelectItem>
                        {profiles.map((pr) => (
                          <SelectItem key={pr.user_id} value={pr.user_id}>
                            {pr.full_name || "(no name)"} {pr.company ? `· ${pr.company}` : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
/* ---------------- Material Prices ---------------- */

const MATERIAL_CATEGORIES = [
  "Cement", "Iron Rods", "Aggregates", "Sand", "Blocks", "Timber",
  "Roofing", "Tiles", "Paint", "Plumbing", "Electrical", "Doors & Windows",
  "Water Tanks", "Other",
] as const;
const AVAILABILITIES = ["In stock", "Limited", "Out of stock"] as const;
const UNITS = ["bag", "piece", "length", "trip", "m²", "m³", "litre", "kg", "tonne", "pack", "roll", "sheet"] as const;

function emptyMaterial(): Partial<Material> {
  return {
    name: "", category: "Cement", brand: "", unit: "bag",
    price_ghs: 0, previous_price_ghs: null,
    availability: "In stock", typical_uses: "", notes: "", sort_order: 0,
  };
}

function MaterialsAdmin() {
  const [items, setItems] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Material> | null>(null);
  const [filter, setFilter] = useState("");

  async function load() {
    setLoading(true);
    const { data } = await supabase.from("material_prices").select("*").order("sort_order").order("category");
    setItems(data ?? []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!editing) return;
    if (!editing.name || !editing.category || !editing.unit || editing.price_ghs == null) {
      toast.error("Name, category, unit and price are required"); return;
    }
    const { id, ...rest } = editing as Material;
    const payload: any = { ...rest };
    if (id) {
      const existing = items.find((m) => m.id === id);
      if (existing && existing.price_ghs !== payload.price_ghs) {
        payload.previous_price_ghs = existing.price_ghs;
      }
      const { error } = await supabase.from("material_prices").update(payload).eq("id", id);
      if (error) return toast.error(error.message);
      toast.success("Material updated");
    } else {
      const { error } = await supabase.from("material_prices").insert(payload);
      if (error) return toast.error(error.message);
      toast.success("Material created");
    }
    setEditing(null);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this material?")) return;
    const { error } = await supabase.from("material_prices").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  }

  const filtered = items.filter((m) => {
    if (!filter) return true;
    const s = filter.toLowerCase();
    return m.name.toLowerCase().includes(s) || (m.brand || "").toLowerCase().includes(s) || m.category.toLowerCase().includes(s);
  });

  return (
    <Card className="border-navy/10">
      <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap">
        <CardTitle className="font-display text-navy">Material Prices ({items.length})</CardTitle>
        <div className="flex gap-2 items-center">
          <Input placeholder="Filter…" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-9 w-48" />
          <Button variant="outline" size="sm" onClick={load}><RefreshCw className="h-4 w-4" /></Button>
          <Button size="sm" className="bg-navy text-white hover:bg-navy/90" onClick={() => setEditing(emptyMaterial())}>
            <Plus className="h-4 w-4 mr-1" /> New material
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead className="text-right">Price (GH₵)</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell><Badge variant="outline">{m.category}</Badge></TableCell>
                    <TableCell className="font-medium">{m.name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{m.brand || "—"}</TableCell>
                    <TableCell className="text-xs">{m.unit}</TableCell>
                    <TableCell className="text-right font-mono">{m.price_ghs.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge className={
                        m.availability === "In stock" ? "bg-green-100 text-green-800 border border-green-200"
                        : m.availability === "Limited" ? "bg-amber-100 text-amber-800 border border-amber-200"
                        : "bg-red-100 text-red-800 border border-red-200"
                      }>{m.availability}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="icon" variant="ghost" onClick={() => setEditing(m)}><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" onClick={() => remove(m.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No materials</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-navy">{editing?.id ? "Edit material" : "New material"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name *"><Input value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Ghacem Portland Cement 50kg" /></Field>
              <Field label="Category *">
                <Select value={editing.category ?? "Cement"} onValueChange={(v) => setEditing({ ...editing, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{MATERIAL_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Brand"><Input value={editing.brand ?? ""} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} placeholder="Ghacem / Dangote / etc." /></Field>
              <Field label="Unit *">
                <Select value={editing.unit ?? "bag"} onValueChange={(v) => setEditing({ ...editing, unit: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{UNITS.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Current price (GH₵) *"><Input type="number" min={0} step="0.01" value={editing.price_ghs ?? 0} onChange={(e) => setEditing({ ...editing, price_ghs: Number(e.target.value) })} /></Field>
              <Field label="Previous price (GH₵)"><Input type="number" min={0} step="0.01" value={editing.previous_price_ghs ?? ""} onChange={(e) => setEditing({ ...editing, previous_price_ghs: e.target.value === "" ? null : Number(e.target.value) })} placeholder="Auto-filled on price change" /></Field>
              <Field label="Availability">
                <Select value={editing.availability ?? "In stock"} onValueChange={(v) => setEditing({ ...editing, availability: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{AVAILABILITIES.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="Sort order"><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></Field>
              <Field label="Typical uses" className="md:col-span-2">
                <Textarea rows={2} value={editing.typical_uses ?? ""} onChange={(e) => setEditing({ ...editing, typical_uses: e.target.value })} placeholder="e.g. Structural concrete, foundations, columns" />
              </Field>
              <Field label="Source notes (supplier, market, date checked)" className="md:col-span-2">
                <Textarea rows={2} value={editing.notes ?? ""} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} placeholder="e.g. Sourced from Kaneshie Market, checked Nov 12 2026" />
              </Field>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button className="bg-navy text-white hover:bg-navy/90" onClick={save}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
