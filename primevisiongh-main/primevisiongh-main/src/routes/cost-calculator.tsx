import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { supabase } from "@/integrations/supabase/client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Calculator, Download, MessageSquare, Loader2 } from "lucide-react";

export const Route = createFileRoute("/cost-calculator")({
  head: () => ({
    meta: [
      { title: "Construction Cost Calculator — PrimeVision Ghana" },
      { name: "description", content: "Estimate the cost of building in Ghana. Powered by live market prices — foundation, superstructure, finishes, labour and more." },
      { property: "og:title", content: "Ghana Construction Cost Calculator" },
      { property: "og:description", content: "Free preliminary construction cost estimate in Ghana Cedis." },
    ],
    links: [{ rel: "canonical", href: "/cost-calculator" }],
  }),
  component: CalcPage,
});

const REGIONS = ["Greater Accra","Ashanti","Eastern","Central","Western","Northern","Volta","Bono","Upper East","Upper West","Savannah","North East","Oti","Ahafo","Bono East","Western North"];
const BUILDING_TYPES = ["Residential","Commercial","Industrial","School","Church","Office","Warehouse","Mixed-use"];
const FOUNDATIONS = [
  { id: "strip", label: "Strip footing (standard)", factor: 1.0 },
  { id: "raft", label: "Raft foundation", factor: 1.35 },
  { id: "pad", label: "Pad footing", factor: 0.9 },
  { id: "pile", label: "Pile foundation", factor: 1.8 },
];
const ROOFING = [
  { id: "aluzinc", label: "Aluzinc sheets", factor: 1.0 },
  { id: "long-span", label: "Long-span coloured", factor: 1.3 },
  { id: "tile", label: "Concrete/clay tile", factor: 1.6 },
  { id: "shingle", label: "Asphalt shingles", factor: 1.4 },
];
const WALLS = [
  { id: "sandcrete-6", label: "6\" sandcrete blocks", factor: 1.0 },
  { id: "sandcrete-8", label: "8\" sandcrete blocks", factor: 1.15 },
  { id: "clay-brick", label: "Clay brick", factor: 1.25 },
  { id: "hollow-clay", label: "Hollow clay blocks", factor: 1.2 },
];
const FLOOR_FINISH = [
  { id: "screed", label: "Cement screed", factor: 0.4 },
  { id: "ceramic", label: "Ceramic tiles", factor: 1.0 },
  { id: "porcelain", label: "Porcelain tiles", factor: 1.4 },
  { id: "wood", label: "Wood / laminate", factor: 1.6 },
  { id: "marble", label: "Marble / granite", factor: 2.2 },
];
const CEILING = [
  { id: "pvc", label: "PVC ceiling", factor: 1.0 },
  { id: "gypsum", label: "Gypsum board", factor: 1.2 },
  { id: "pop", label: "POP ceiling", factor: 1.5 },
];
const WINDOWS = [
  { id: "louvre", label: "Louvre windows", factor: 0.7 },
  { id: "sliding-alu", label: "Aluminium sliding", factor: 1.0 },
  { id: "casement", label: "Casement", factor: 1.15 },
  { id: "upvc", label: "uPVC double-glazed", factor: 1.5 },
];
const DOORS = [
  { id: "flush", label: "Flush wooden", factor: 1.0 },
  { id: "panel", label: "Panelled hardwood", factor: 1.4 },
  { id: "steel", label: "Steel security", factor: 1.6 },
];
const ELECTRICAL = [
  { id: "basic", label: "Basic", factor: 0.8 },
  { id: "standard", label: "Standard", factor: 1.0 },
  { id: "smart", label: "Smart / premium", factor: 1.5 },
];
const PLUMBING = [
  { id: "basic", label: "Basic", factor: 0.8 },
  { id: "standard", label: "Standard", factor: 1.0 },
  { id: "premium", label: "Premium fixtures", factor: 1.4 },
];
const QUALITY = [
  { id: "basic", label: "Basic", factor: 0.75 },
  { id: "standard", label: "Standard", factor: 1.0 },
  { id: "premium", label: "Premium", factor: 1.35 },
  { id: "luxury", label: "Luxury", factor: 1.8 },
];
const REGION_FACTOR: Record<string, number> = {
  "Greater Accra": 1.15, "Ashanti": 1.05, "Western": 1.0, "Eastern": 0.98, "Central": 0.98,
  "Volta": 0.95, "Bono": 0.95, "Bono East": 0.95, "Ahafo": 0.95, "Oti": 0.95,
  "Northern": 1.0, "Savannah": 1.0, "North East": 1.0, "Upper East": 1.05, "Upper West": 1.05, "Western North": 0.98,
};

// Base rate GH₵ per m² for a "standard residential" build using benchmark prices.
// This is dynamically adjusted by the current cement price to reflect the market.
const BASE_RATE_PER_M2 = 4500; // benchmark

type MaterialRow = { name: string; category: string; price_ghs: number; unit: string };

function fmt(n: number) {
  return new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS", maximumFractionDigits: 0 }).format(n);
}

function CalcPage() {
  const [materials, setMaterials] = useState<MaterialRow[]>([]);
  const [state, setState] = useState({
    buildingType: "Residential",
    unit: "m2" as "m2" | "sqft",
    size: 250,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    foundation: "strip",
    roofing: "aluzinc",
    wall: "sandcrete-6",
    floor: "ceramic",
    ceiling: "pvc",
    window: "sliding-alu",
    door: "flush",
    electrical: "standard",
    plumbing: "standard",
    interior: "standard",
    exterior: "standard",
    region: "Greater Accra",
    name: "",
    email: "",
    phone: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    supabase.from("material_prices").select("name,category,price_ghs,unit").then(({ data }) => {
      setMaterials((data as any[]) || []);
    });
  }, []);

  const areaM2 = state.unit === "sqft" ? state.size * 0.092903 : state.size;

  const results = useMemo(() => {
    // dynamic factor from live cement price (benchmark ≈ 112 GH₵ / 50kg bag)
    const cement = materials.find((m) => m.category === "Cement");
    const marketFactor = cement ? cement.price_ghs / 112 : 1;

    const fFound = FOUNDATIONS.find((x) => x.id === state.foundation)!.factor;
    const fRoof = ROOFING.find((x) => x.id === state.roofing)!.factor;
    const fWall = WALLS.find((x) => x.id === state.wall)!.factor;
    const fFloor = FLOOR_FINISH.find((x) => x.id === state.floor)!.factor;
    const fCeil = CEILING.find((x) => x.id === state.ceiling)!.factor;
    const fWin = WINDOWS.find((x) => x.id === state.window)!.factor;
    const fDoor = DOORS.find((x) => x.id === state.door)!.factor;
    const fElec = ELECTRICAL.find((x) => x.id === state.electrical)!.factor;
    const fPlum = PLUMBING.find((x) => x.id === state.plumbing)!.factor;
    const fInt = QUALITY.find((x) => x.id === state.interior)!.factor;
    const fExt = QUALITY.find((x) => x.id === state.exterior)!.factor;
    const fRegion = REGION_FACTOR[state.region] ?? 1;
    const bldTypeFactor = state.buildingType === "Industrial" || state.buildingType === "Warehouse" ? 0.85
                        : state.buildingType === "Commercial" || state.buildingType === "Office" ? 1.1
                        : state.buildingType === "School" || state.buildingType === "Church" ? 0.95 : 1;
    const floorMultiplier = 1 + (state.floors - 1) * 0.85;

    const effectiveArea = areaM2 * floorMultiplier;
    const perM2 = BASE_RATE_PER_M2 * marketFactor * fRegion * bldTypeFactor * ((fInt + fExt) / 2);

    // Breakdown weights of total structural cost
    const foundationCost = perM2 * effectiveArea * 0.10 * fFound;
    const substructureCost = perM2 * effectiveArea * 0.08;
    const superstructureCost = perM2 * effectiveArea * 0.22 * fWall;
    const roofingCost = perM2 * effectiveArea * 0.10 * fRoof;
    const finishesCost = perM2 * effectiveArea * 0.18 * ((fFloor + fCeil + fWin + fDoor) / 4);
    const electricalCost = perM2 * effectiveArea * 0.07 * fElec;
    const plumbingCost = perM2 * effectiveArea * 0.07 * fPlum;
    const materialCost = foundationCost + substructureCost + superstructureCost + roofingCost + finishesCost + electricalCost + plumbingCost;
    const labourCost = materialCost * 0.28;
    const preContingency = materialCost + labourCost;
    const contingency = preContingency * 0.07;
    const total = preContingency + contingency;

    // Duration estimate (months): base 3 + 0.015 per m² * floors
    const durationMonths = Math.max(3, Math.round(3 + 0.015 * areaM2 * state.floors));
    const workforce = Math.max(6, Math.round(areaM2 / 40));

    return {
      perM2: total / effectiveArea,
      total,
      breakdown: [
        { key: "Foundation", value: foundationCost, color: "#0A2A66" },
        { key: "Substructure", value: substructureCost, color: "#1D4297" },
        { key: "Superstructure (walls)", value: superstructureCost, color: "#2C5DBF" },
        { key: "Roofing", value: roofingCost, color: "#D4AF37" },
        { key: "Finishes", value: finishesCost, color: "#B8912C" },
        { key: "Electrical", value: electricalCost, color: "#6B7280" },
        { key: "Plumbing", value: plumbingCost, color: "#94A3B8" },
        { key: "Labour", value: labourCost, color: "#334155" },
        { key: "Contingency (7%)", value: contingency, color: "#9CA3AF" },
      ],
      durationMonths,
      workforce,
      marketFactor,
    };
  }, [state, materials, areaM2]);

  const printPdf = () => window.print();

  const submitEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!state.name || !state.email || !state.phone) return;
    setSending(true);
    await supabase.from("quote_requests").insert({
      full_name: state.name, email: state.email, phone: state.phone,
      project_type: state.buildingType, budget: `Est. ${fmt(results.total)}`, location: state.region,
      description: `Cost calculator estimate\nSize: ${state.size} ${state.unit} · Floors: ${state.floors} · Bedrooms: ${state.bedrooms} · Bathrooms: ${state.bathrooms}\nFoundation: ${state.foundation} · Roofing: ${state.roofing} · Walls: ${state.wall}\nInterior: ${state.interior} · Exterior: ${state.exterior}\nEstimated total: ${fmt(results.total)} (${fmt(results.perM2)}/m²)\nDuration: ~${results.durationMonths} months`,
    });
    setSending(false);
    setSent(true);
  };

  return (
    <>
      <PageHero eyebrow="Preliminary estimate" title="Ghana Construction Cost Calculator" subtitle="Powered by live Ghana market prices. Enter your project details for a preliminary preliminary estimate." />
      <section className="py-12 lg:py-16 print:py-4">
        <div className="container-x grid lg:grid-cols-[420px_1fr] gap-8 print:block">
          {/* INPUTS */}
          <form className="bg-card border border-border p-6 space-y-4 print:hidden">
            <div className="flex items-center gap-2 text-navy font-display text-lg">
              <Calculator className="h-5 w-5 text-gold" /> Project details
            </div>
            <Row><Sel label="Building type" value={state.buildingType} onChange={(v) => setState({ ...state, buildingType: v })} options={BUILDING_TYPES.map((v) => ({ id: v, label: v }))} /></Row>
            <div className="grid grid-cols-2 gap-3">
              <Num label={`Size (${state.unit === "m2" ? "m²" : "sqft"})`} value={state.size} onChange={(v) => setState({ ...state, size: v })} min={20} />
              <Sel label="Unit" value={state.unit} onChange={(v) => setState({ ...state, unit: v as any })} options={[{id:"m2",label:"m²"},{id:"sqft",label:"sqft"}]} />
              <Num label="Floors" value={state.floors} onChange={(v) => setState({ ...state, floors: v })} min={1} max={20} />
              <Num label="Bedrooms" value={state.bedrooms} onChange={(v) => setState({ ...state, bedrooms: v })} min={0} />
              <Num label="Bathrooms" value={state.bathrooms} onChange={(v) => setState({ ...state, bathrooms: v })} min={0} />
              <Sel label="Region" value={state.region} onChange={(v) => setState({ ...state, region: v })} options={REGIONS.map((v) => ({ id: v, label: v }))} />
            </div>
            <Row><Sel label="Foundation" value={state.foundation} onChange={(v) => setState({ ...state, foundation: v })} options={FOUNDATIONS} /></Row>
            <Row><Sel label="Roofing" value={state.roofing} onChange={(v) => setState({ ...state, roofing: v })} options={ROOFING} /></Row>
            <Row><Sel label="Wall material" value={state.wall} onChange={(v) => setState({ ...state, wall: v })} options={WALLS} /></Row>
            <Row><Sel label="Floor finish" value={state.floor} onChange={(v) => setState({ ...state, floor: v })} options={FLOOR_FINISH} /></Row>
            <Row><Sel label="Ceiling finish" value={state.ceiling} onChange={(v) => setState({ ...state, ceiling: v })} options={CEILING} /></Row>
            <Row><Sel label="Window type" value={state.window} onChange={(v) => setState({ ...state, window: v })} options={WINDOWS} /></Row>
            <Row><Sel label="Door type" value={state.door} onChange={(v) => setState({ ...state, door: v })} options={DOORS} /></Row>
            <Row><Sel label="Electrical spec" value={state.electrical} onChange={(v) => setState({ ...state, electrical: v })} options={ELECTRICAL} /></Row>
            <Row><Sel label="Plumbing spec" value={state.plumbing} onChange={(v) => setState({ ...state, plumbing: v })} options={PLUMBING} /></Row>
            <div className="grid grid-cols-2 gap-3">
              <Sel label="Interior quality" value={state.interior} onChange={(v) => setState({ ...state, interior: v })} options={QUALITY} />
              <Sel label="Exterior quality" value={state.exterior} onChange={(v) => setState({ ...state, exterior: v })} options={QUALITY} />
            </div>
          </form>

          {/* RESULTS */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <Stat label="Estimated total" value={fmt(results.total)} highlight />
              <Stat label="Cost per m²" value={fmt(results.perM2)} />
              <Stat label="Approx. duration" value={`${results.durationMonths} months`} />
            </div>

            <div className="bg-card border border-border p-6">
              <h3 className="font-display text-navy text-xl mb-4">Cost breakdown</h3>
              <div className="grid md:grid-cols-2 gap-4 items-center">
                <div className="h-72">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={results.breakdown} dataKey="value" nameKey="key" outerRadius={100} innerRadius={55}>
                        {results.breakdown.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Pie>
                      <Tooltip formatter={(v: any) => fmt(Number(v))} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <ul className="space-y-2">
                  {results.breakdown.map((b) => {
                    const pct = (b.value / results.total) * 100;
                    return (
                      <li key={b.key}>
                        <div className="flex items-center justify-between text-sm">
                          <span className="inline-flex items-center gap-2">
                            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: b.color }} />
                            <span className="text-navy font-medium">{b.key}</span>
                          </span>
                          <span className="text-muted-foreground">{fmt(b.value)} · {pct.toFixed(1)}%</span>
                        </div>
                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden mt-1">
                          <div className="h-full" style={{ width: `${pct}%`, background: b.color }} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border p-6">
              <h3 className="font-display text-navy text-xl mb-3">Suggested construction phases</h3>
              <ol className="grid sm:grid-cols-2 gap-3 text-sm">
                {[
                  ["Design & permits", `${Math.max(1, Math.round(results.durationMonths * 0.15))} months`],
                  ["Site prep & foundation", `${Math.max(1, Math.round(results.durationMonths * 0.2))} months`],
                  ["Superstructure & roofing", `${Math.max(1, Math.round(results.durationMonths * 0.3))} months`],
                  ["MEP & finishes", `${Math.max(1, Math.round(results.durationMonths * 0.25))} months`],
                  ["External works & handover", `${Math.max(1, Math.round(results.durationMonths * 0.1))} months`],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-3 rounded-sm border border-border p-3">
                    <span className="text-gold font-display text-lg leading-none">0{i + 1}</span>
                    <div><div className="text-navy font-semibold">{t}</div><div className="text-muted-foreground text-xs">{d}</div></div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 text-sm text-muted-foreground">Est. workforce on site: <strong className="text-navy">≈ {results.workforce} workers</strong></div>
            </div>

            <div className="rounded-sm border border-gold/40 bg-gold/5 p-4 text-sm text-navy">
              <strong>Preliminary estimate.</strong> Figures use live Ghana material prices and industry benchmarks. Final cost depends on site conditions, design detail, and market fluctuation. Please <Link to="/quote" className="underline">request a professional quotation</Link>.
            </div>

            <div className="flex flex-wrap gap-3 print:hidden">
              <button onClick={printPdf} className="inline-flex items-center gap-2 rounded-sm bg-navy text-white px-5 py-3 text-sm hover:bg-navy-deep">
                <Download className="h-4 w-4" /> Download / print estimate
              </button>
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-sm border border-navy text-navy px-5 py-3 text-sm hover:bg-navy hover:text-white">
                Request detailed quotation
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-sm border border-gold text-navy px-5 py-3 text-sm hover:bg-gold">
                <MessageSquare className="h-4 w-4" /> Book consultation
              </Link>
            </div>

            <form onSubmit={submitEmail} className="bg-card border border-border p-6 print:hidden">
              <h3 className="font-display text-navy text-xl mb-3">Email me this estimate</h3>
              {sent ? (
                <p className="text-sm text-green-700">Sent. A project manager will follow up shortly.</p>
              ) : (
                <div className="grid sm:grid-cols-3 gap-3">
                  <input required placeholder="Full name" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} className="rounded-sm border border-input bg-background px-3 py-2 text-sm" />
                  <input required type="email" placeholder="Email" value={state.email} onChange={(e) => setState({ ...state, email: e.target.value })} className="rounded-sm border border-input bg-background px-3 py-2 text-sm" />
                  <input required placeholder="Phone" value={state.phone} onChange={(e) => setState({ ...state, phone: e.target.value })} className="rounded-sm border border-input bg-background px-3 py-2 text-sm" />
                  <button disabled={sending} className="sm:col-span-3 inline-flex items-center justify-center gap-2 rounded-sm bg-navy text-white px-5 py-2.5 text-sm hover:bg-navy-deep disabled:opacity-60">
                    {sending && <Loader2 className="h-4 w-4 animate-spin" />} Send estimate to my email
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ children }: { children: React.ReactNode }) { return <div>{children}</div>; }
function Sel({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; label: string }[] }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-navy mb-1 block">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:border-gold">
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </label>
  );
}
function Num({ label, value, onChange, min = 0, max }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-navy mb-1 block">{label}</span>
      <input type="number" value={value} min={min} max={max} onChange={(e) => onChange(Number(e.target.value) || 0)} className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:border-gold" />
    </label>
  );
}
function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`p-5 border ${highlight ? "bg-navy text-white border-navy" : "bg-card border-border"}`}>
      <div className={`text-xs uppercase tracking-wider ${highlight ? "text-gold" : "text-muted-foreground"}`}>{label}</div>
      <div className={`font-display text-2xl mt-1 ${highlight ? "text-white" : "text-navy"}`}>{value}</div>
    </div>
  );
}
