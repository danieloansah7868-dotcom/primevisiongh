export const SITE = {
  name: "PrimeVision ArchiDesign & Construction",
  short: "PrimeVision",
  tagline: "Architecture and construction in Accra",
  description:
    "An architecture and construction studio in Ablekuma, Accra. Design, permits, building and cost control under one roof.",
  address: "Ablekuma - Manhean, Accra, Ghana",
  phone: "0242440899",
  whatsapp: "0592092549",
  whatsappLink: "https://wa.me/+233592092549",
  email: "info@primevision.gh",
  hours: "Mon – Fri · 8:00 – 17:30  •  Sat · 9:00 – 13:00",
  socials: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#",
  },
} as const;

export const PAYMENT_DETAILS = {
  accountName: "Millicent Yeboah",
  channels: [
    {
      id: "mtn-momo",
      label: "MTN Mobile Money",
      number: "0592092549",
      name: "Millicent Yeboah",
      helper: "Dial *170# → Send Money → Momo Number",
    },
    {
      id: "bank",
      label: "Bank Transfer",
      number: "0592092549",
      name: "Millicent Yeboah",
      helper: "Use this account number for direct bank transfer",
    },
    {
      id: "cash",
      label: "Cash on Visit",
      number: "By appointment",
      name: "Millicent Yeboah",
      helper: "Pay at our office in Ablekuma – Manhean, Accra",
    },
  ],
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/marketplace", label: "Design Marketplace" },
  { to: "/track", label: "Project Tracking" },
  { to: "/cost-calculator", label: "Cost Calculator" },
  { to: "/materials", label: "Material Prices" },
  { to: "/blog", label: "Blog" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
  { to: "/portal", label: "Client Portal" },
] as const;

import img216 from "@/assets/portfolio/IMG_0216.jpeg.asset.json";
import img233 from "@/assets/portfolio/IMG_0233.jpeg.asset.json";
import img234 from "@/assets/portfolio/IMG_0234.jpeg.asset.json";
import img228 from "@/assets/portfolio/IMG_0228.jpeg.asset.json";
import img341 from "@/assets/portfolio/IMG_0341.jpeg.asset.json";
import img342 from "@/assets/portfolio/IMG_0342.jpeg.asset.json";
import img346 from "@/assets/portfolio/IMG_0346.jpeg.asset.json";
import img347 from "@/assets/portfolio/IMG_0347.jpeg.asset.json";
import img371 from "@/assets/portfolio/IMG_0371.jpeg.asset.json";
import img373 from "@/assets/portfolio/IMG_0373.jpeg.asset.json";
import pokuasiDay from "@/assets/portfolio/pokuasi-day.png.asset.json";
import pokuasiNight from "@/assets/portfolio/pokuasi-night.png.asset.json";
import peduasiAerial from "@/assets/portfolio/peduasi-aerial.png.asset.json";
import peduasiFront from "@/assets/portfolio/peduasi-front.jpeg.asset.json";

export const SERVICES = [
  {
    slug: "building-construction",
    title: "Building Construction",
    icon: "Building2",
    photo: img216.url,
    blurb: "Homes, offices and warehouses — built by crews we supervise daily.",
    tagline: "We run the site, the programme and the budget, and hand over a finished building.",
    intro:
      "From private homes in East Legon to office floors in Ridge, our construction crews turn drawings into buildings that stand up to Accra's climate. We work with trained Ghanaian craftsmen, tested materials and daily site supervision, so what we hand over is safe, finished and built to last.",
    highlights: [
      "Residential villas, duplexes and apartment blocks",
      "Commercial offices, retail spaces and mixed-use developments",
      "Industrial warehouses, factories and light-manufacturing units",
      "On-site quality control, safety supervision and daily progress reporting",
    ],
    process: [
      "Site setup, boundary marking and setting-out",
      "Substructure — excavation, foundations and DPC",
      "Superstructure — blockwork, columns, beams and slabs",
      "Roofing, plastering, finishes and MEP installation",
      "Snagging, handover and post-completion support",
    ],
  },
  {
    slug: "architectural-design",
    title: "Architectural Design",
    icon: "DraftingCompass",
    photo: pokuasiDay.url,
    blurb: "Design for Ghana's climate, carried through to permit-ready drawings.",
    tagline: "Shade, cross-ventilation and honest materials, drawn for permit submission.",
    intro:
      "Our architects design for how you actually live and work in Ghana — deep shading, cross-ventilation, generous outdoor rooms and materials that age well. We take you from a first sketch to drawings the city assembly will approve.",
    highlights: [
      "Concept design, 3D renders and walk-throughs",
      "Working drawings and permit documentation",
      "Climate-responsive, passive-cooled layouts",
      "Coordination with structural, MEP and QS consultants",
    ],
    process: [
      "Client brief and site analysis",
      "Concept design and 3D visualisation",
      "Design development and material selection",
      "Working drawings and permit submission",
      "Construction-stage design support",
    ],
  },
  {
    slug: "quantity-surveying",
    title: "Quantity Surveying",
    icon: "Calculator",
    photo: img234.url,
    blurb: "Cost plans, BoQs and valuations that keep the budget honest.",
    tagline: "Know what the project will cost before the first block is laid.",
    intro:
      "Our quantity surveyors give you numbers you can make decisions on. From early feasibility budgets to final accounts, we watch your money at every stage of the project.",
    highlights: [
      "Preliminary cost estimates and feasibility studies",
      "Bills of Quantities (BoQs) and tender documents",
      "Interim valuations, variations and final accounts",
      "Tender evaluation and contractor selection support",
    ],
    process: [
      "Feasibility budget and cost plan",
      "Detailed BoQ preparation",
      "Tender documentation and evaluation",
      "Monthly valuations and cost reporting",
      "Final account and close-out",
    ],
  },
  {
    slug: "project-management",
    title: "Project Management",
    icon: "ClipboardList",
    photo: img233.url,
    blurb: "Programme, procurement and reporting — one accountable team.",
    tagline: "One team, one programme, weekly reports from site.",
    intro:
      "We run your project as if it were our own — programming, procurement, coordination and reporting — so you get clear visibility and no surprises from ground-breaking to handover.",
    highlights: [
      "Master programme and milestone tracking",
      "Procurement planning and supplier vetting",
      "Weekly progress reports with photos",
      "Risk, safety and quality management",
    ],
    process: [
      "Project initiation and stakeholder alignment",
      "Programme, budget and procurement plan",
      "Execution, monitoring and reporting",
      "Change control and risk management",
      "Handover, defects liability and close-out",
    ],
  },
  {
    slug: "renovation",
    title: "Renovation & Remodeling",
    icon: "Hammer",
    photo: img373.url,
    blurb: "Extensions, refits and repairs to existing buildings.",
    tagline: "Work on what stands — without losing the building you have.",
    intro:
      "Whether it's a tired family home or a commercial space that no longer works, our renovation team modernises, extends and refinishes with minimal disruption to what's around it.",
    highlights: [
      "Full home makeovers and extensions",
      "Kitchen, bathroom and interior remodels",
      "Commercial fit-outs and office refurbishments",
      "Structural repairs and heritage restorations",
    ],
    process: [
      "Condition survey and scope agreement",
      "Design, budgeting and material selection",
      "Careful demolition and structural works",
      "Finishes, MEP upgrades and decoration",
      "Deep clean, snagging and handover",
    ],
  },
  {
    slug: "structural-engineering",
    title: "Structural Engineering",
    icon: "Wrench",
    photo: img341.url,
    blurb: "Foundations and frames designed for local soils and loading.",
    tagline: "Structure designed to local codes, soils and workmanship.",
    intro:
      "Our structural engineers design foundations, frames and slabs that are safe, economical and buildable — with detailing suited to local soils, materials and the crews who will pour them.",
    highlights: [
      "Foundation design for varied Ghanaian soils",
      "RC frames, slabs and retaining walls",
      "Steel and composite structures",
      "Structural audits and remedial design",
    ],
    process: [
      "Site and soil investigation review",
      "Structural scheme and load analysis",
      "Detailed design and calculations",
      "Rebar detailing and construction drawings",
      "Site inspection and QA/QC",
    ],
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    icon: "Sofa",
    photo: img346.url,
    blurb: "Interiors planned around how you live and work.",
    tagline: "Rooms that stay cool, wear well and suit the way you use them.",
    intro:
      "We design interiors that work in our climate and hold up to daily use — with materials sourced locally where possible.",
    highlights: [
      "Space planning and mood-boarding",
      "Furniture, finishes and lighting specification",
      "Bespoke joinery and built-in cabinetry",
      "Turnkey styling and installation",
    ],
    process: [
      "Discovery and lifestyle brief",
      "Concept, palette and 3D visuals",
      "Detailed specifications and procurement",
      "Installation and site coordination",
      "Final styling and photography",
    ],
  },
  {
    slug: "cost-estimation",
    title: "Cost Estimation",
    icon: "Coins",
    photo: img342.url,
    blurb: "Estimates priced against current Ghana material and labour rates.",
    tagline: "Numbers you can take to a bank or a board.",
    intro:
      "Using live Ghana material prices and current labour rates, we prepare estimates that give you clarity from the first conversation.",
    highlights: [
      "Rapid rule-of-thumb estimates for feasibility",
      "Elemental cost plans for design decisions",
      "Detailed estimates with itemised BoQs",
      "Cash-flow forecasts and drawdown schedules",
    ],
    process: [
      "Brief and scope confirmation",
      "Quantities take-off from drawings",
      "Pricing against live Ghana rates",
      "Contingency and cash-flow modelling",
      "Report, review and sign-off",
    ],
  },
  {
    slug: "maintenance",
    title: "Building Maintenance",
    icon: "ShieldCheck",
    photo: img371.url,
    blurb: "Planned servicing and call-outs after handover.",
    tagline: "A building is a long commitment. We keep it working.",
    intro:
      "Buildings need care after the ribbon is cut. Our maintenance teams keep yours in shape with planned servicing and a quick response when something fails.",
    highlights: [
      "Planned preventive maintenance schedules",
      "24/7 reactive call-outs for critical issues",
      "Electrical, plumbing and HVAC servicing",
      "Painting, waterproofing and roof upkeep",
    ],
    process: [
      "Facility audit and asset register",
      "Maintenance plan and SLA agreement",
      "Scheduled visits and preventive works",
      "Reactive response and issue tracking",
      "Quarterly reporting and reviews",
    ],
  },
];

export const STATS = [
  { value: "12+", label: "Years of practice" },
  { value: "120+", label: "Projects delivered" },
  { value: "98%", label: "On-time completion" },
  { value: "GH₵ 80M+", label: "Construction value" },
];

export const TESTIMONIALS = [
  {
    name: "Kwame Asare",
    role: "Private Client, East Legon",
    rating: 5,
    text: "PrimeVision delivered our family home three weeks ahead of schedule. The detailing and finish are world-class.",
  },
  {
    name: "Akua Boateng",
    role: "MD, Apex Holdings",
    rating: 5,
    text: "From concept to keys, the team ran our office tower like clockwork. Transparent reporting and zero surprises on cost.",
  },
  {
    name: "Pastor Daniel Owusu",
    role: "Church Board, Tema",
    rating: 5,
    text: "A team you can trust. They respected our budget and our timeline, and the quality speaks for itself.",
  },
];

export const PARTNERS = [
  "Ghana Institute of Architects",
  "Ministry of Works & Housing",
  "GhIE",
] as const;

export const BLOG_POSTS = [
  {
    slug: "ghana-building-code-2025",
    title: "Navigating Ghana's Building Code in 2025",
    category: "Building Regulations",
    excerpt:
      "What every developer should know about permitting, structural review and AMA approvals this year.",
    date: "Jun 18, 2026",
    read: "6 min read",
  },
  {
    slug: "cost-saving-residential",
    title: "8 Cost-Saving Decisions for Residential Builds",
    category: "Cost Saving",
    excerpt:
      "Where to spend, where to save, and how to protect long-term value in a hot construction market.",
    date: "May 28, 2026",
    read: "5 min read",
  },
  {
    slug: "climate-responsive-design",
    title: "Climate-Responsive Architecture for West Africa",
    category: "Architecture",
    excerpt: "Passive cooling, deep shading and material choices that perform in our climate.",
    date: "Apr 14, 2026",
    read: "7 min read",
  },
  {
    slug: "structural-rebar-quality",
    title: "How We Audit Rebar Quality on Every Site",
    category: "Engineering",
    excerpt: "Our QA/QC checklist for steel reinforcement — and why it matters for life-safety.",
    date: "Mar 02, 2026",
    read: "4 min read",
  },
];

export const CAREERS = [
  { title: "Senior Quantity Surveyor", type: "Full-time", location: "Accra", dept: "Commercial" },
  { title: "Site Engineer (Civil)", type: "Full-time", location: "Accra", dept: "Engineering" },
  {
    title: "Architectural Designer",
    type: "Full-time",
    location: "Hybrid · Accra",
    dept: "Design",
  },
  { title: "Project Manager", type: "Full-time", location: "Accra", dept: "Delivery" },
  { title: "Health & Safety Officer", type: "Contract", location: "On-site", dept: "HSE" },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Renovation",
  "Architecture",
] as const;

export const FEATURED_PROJECTS = [
  {
    id: "1",
    name: "Manhean Heights Apartments",
    category: "Residential",
    location: "Ablekuma, Accra",
    budget: "GH₵ 4.2M",
    completion: "Q1 2026",
    progress: 62,
    image: img233.url,
  },
  {
    id: "2",
    name: "Ridge Corporate Office",
    category: "Commercial",
    location: "Ridge, Accra",
    budget: "GH₵ 11.8M",
    completion: "Q3 2026",
    progress: 84,
    image: img216.url,
  },
  {
    id: "3",
    name: "Airport City Boutique Office",
    category: "Commercial",
    location: "Airport City, Accra",
    budget: "GH₵ 2.6M",
    completion: "Q2 2026",
    progress: 90,
    image: img234.url,
  },
  {
    id: "4",
    name: "Cantonments Modern Duplex",
    category: "Residential",
    location: "Cantonments, Accra",
    budget: "GH₵ 3.1M",
    completion: "Q4 2025",
    progress: 100,
    image: img228.url,
  },
  {
    id: "5",
    name: "East Legon Twin Villas",
    category: "Residential",
    location: "East Legon, Accra",
    budget: "GH₵ 5.4M",
    completion: "Q3 2025",
    progress: 100,
    image: img341.url,
  },
  {
    id: "6",
    name: "Adenta Contemporary Villa",
    category: "Architecture",
    location: "Adenta, Accra",
    budget: "GH₵ 2.8M",
    completion: "Q1 2026",
    progress: 75,
    image: img342.url,
  },
  {
    id: "7",
    name: "Oyarifa Modern Residence",
    category: "Architecture",
    location: "Oyarifa, Accra",
    budget: "GH₵ 3.6M",
    completion: "Q4 2025",
    progress: 100,
    image: img346.url,
  },
  {
    id: "8",
    name: "Kasoa Family Bungalow",
    category: "Residential",
    location: "Kasoa, Central Region",
    budget: "GH₵ 1.6M",
    completion: "Q2 2025",
    progress: 100,
    image: img347.url,
  },
  {
    id: "9",
    name: "Tema Executive Residence",
    category: "Residential",
    location: "Tema, Ghana",
    budget: "GH₵ 6.2M",
    completion: "Q1 2026",
    progress: 85,
    image: img371.url,
  },
  {
    id: "10",
    name: "Legon Hills Brick Duplex",
    category: "Renovation",
    location: "Legon Hills, Accra",
    budget: "GH₵ 2.4M",
    completion: "Q4 2025",
    progress: 100,
    image: img373.url,
  },
  {
    id: "11",
    name: "Pokuasi Residence",
    category: "Architecture",
    typology: "Design commission",
    location: "Pokuasi, Accra",
    budget: "GH₵ 5,000",
    completion: "Design complete",
    progress: 100,
    image: pokuasiDay.url,
    gallery: [pokuasiDay.url, pokuasiNight.url],
  },
  {
    id: "12",
    name: "Peduasi Residence",
    category: "Architecture",
    typology: "Design commission",
    location: "Peduasi, Eastern Region",
    budget: "GH₵ 6,500 (design)",
    completion: "Design complete",
    progress: 100,
    image: peduasiAerial.url,
    gallery: [peduasiAerial.url, peduasiFront.url],
  },
];
