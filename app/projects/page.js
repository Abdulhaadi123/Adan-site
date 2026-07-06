"use client";
import { useState } from "react";
import Link from "next/link";

const projects = [
  // ── PAKISTAN ──
  {
    id: 1, region: "Pakistan", category: "Civil",
    title: "Overhead Water Tanks",
    client: "NLC / RUDA",
    location: "Chaharbagh, Lahore",
    period: "2023–2025",
    status: "completed",
    detail: "Construction of 3 Overhead Water Tanks, each 150,000 Gallons capacity, 108 ft height. Full grey structure including RCC, shuttering, masonry, plumbing and electrical conduits.",
    tags: ["RCC", "OHWT", "Civil"],
    image: "/images/projects/p36.jpeg",
  },
  {
    id: 2, region: "Pakistan", category: "Civil",
    title: "Zubaida Heights Plaza",
    client: "BDM Group Pakistan",
    location: "Bahria Town Lahore",
    period: "2021–2024",
    status: "completed",
    detail: "Basement + 7 Storeys + Mumty, 40,000 Sft (1 Kanal), 80 ft height. Complete turnkey: grey structure, MEP, tiles/marble, fire alarm, sound system, security cameras, lift installation, parking development.",
    tags: ["Turnkey", "Plaza", "MEP"],
    image: "/images/projects/p45.jpeg",
  },
  {
    id: 3, region: "Pakistan", category: "Civil",
    title: "Plaza 117 Nishtar Commercial",
    client: "Asif Saddique Group (ASG)",
    location: "Bahria Town Lahore",
    period: "2022–2023",
    status: "completed",
    detail: "Basement + 6 Storeys + Mumty, 5 Marlas, 75 ft height. Grey works including RCC structure, block works, plastering, plumbing and electrical.",
    tags: ["Commercial", "Plaza", "Civil"],
    image: "/images/projects/p39.jpeg",
  },
  {
    id: 4, region: "Pakistan", category: "Civil",
    title: "House 75–76 R, PH-7 DHA",
    client: "Asif Malik — US Danum Group",
    location: "DHA Lahore",
    period: "2021–2023",
    status: "completed",
    detail: "1 Kanal, Double Storey with Partial Basement. Complete turnkey including grey structure, all finishes, MEP, horticulture, security cameras, solar system and generator.",
    tags: ["Residential", "Turnkey", "DHA"],
    image: "/images/projects/p40.jpeg",
  },
  {
    id: 5, region: "Pakistan", category: "Civil",
    title: "House 133 Nishtar Block",
    client: "Basit Habib — Mughal Steel Group",
    location: "Bahria Town Lahore",
    period: "2024–2025",
    status: "active",
    detail: "1 Kanal, Double Storey with Full Basement. Complete grey structure including RCC, block works, plastering, plumbing, electrical, PCC and roof treatment.",
    tags: ["Residential", "Grey Structure"],
    image: "/images/projects/p41.jpeg",
  },
  {
    id: 6, region: "Pakistan", category: "Civil",
    title: "House 243 Oversees B Block",
    client: "Eng. Afzal Butt — SEPCO-III",
    location: "Bahria Town Lahore",
    period: "2024–2025",
    status: "active",
    detail: "1 Kanal, Double Storey. Complete grey + finishes including tiles, marble, paint, aluminum windows, MEP, horticulture and security cameras.",
    tags: ["Residential", "Turnkey"],
    image: "/images/projects/p42.jpeg",
  },
  {
    id: 7, region: "Pakistan", category: "Civil",
    title: "House 527 Johar Block",
    client: "BDM Group Pakistan",
    location: "Bahria Town Lahore",
    period: "2022–2023",
    status: "completed",
    detail: "10 Marla, Double Storey. Complete turnkey including grey structure, all finishes: tiles, marble, paint, safety grills, aluminum windows, MEP works, and security cameras.",
    tags: ["Residential", "Turnkey"],
    image: "/images/projects/p42.jpeg",
  },
  {
    id: 8, region: "Pakistan", category: "Civil",
    title: "House 180/1 Ghazi Block",
    client: "Mian Ahmad Virk — Advocate UK",
    location: "Bahria Town Lahore",
    period: "2024–2025",
    status: "active",
    detail: "12 Marla, Double Storey. Complete grey + finishes including RCC structure, block works, plastering, plumbing, electrical, tiles, marble, paint, aluminum windows, MEP, horticulture and security cameras.",
    tags: ["Residential", "Turnkey"],
    image: "/images/projects/p41.jpeg",
  },
  // ── KSA ──
  {
    id: 9, region: "KSA", category: "Industrial",
    title: "Air Separation Plant (ASP)",
    client: "Abdullah Hashim Group (AHG)",
    location: "Baysh, Jazan Economic City, KSA",
    period: "2010",
    status: "completed",
    detail: "240 tons/day Oxygen ASU — complete turnkey. Civil infrastructure, mechanical piping (CS/SS/Monel ½\"–24\"), equipment installation (compressors, cold boxes, cooling towers, vaporizers), electrical & instrumentation, fire fighting/alarm/hydrant system, commissioning and operation.",
    tags: ["Turnkey", "Industrial", "E&I"],
    image: "/images/projects/p75.jpeg",
  },
  {
    id: 10, region: "KSA", category: "Pipeline",
    title: "SWCC Fuel Oil Pipeline Rehabilitation",
    client: "SWCC / MIJAJCO",
    location: "Jeddah, KSA",
    period: "2009–2014",
    status: "completed",
    detail: "16\" dia pipeline, 38 KM length, 360 tons/hr flow rate, 55 bars design pressure. Multiple repair/replacement contracts over 6 years including 15+ individual site locations. Activities: excavation, nitrogen purging, pipe replacement, sand blasting, coating, wrapping, backfill, asphalting.",
    tags: ["Pipeline", "SWCC", "Petroleum"],
    image: "/images/projects/p46.jpeg",
  },
  {
    id: 11, region: "KSA", category: "Mechanical",
    title: "Boiler Piping — IPP Rabigh (Unit #01 & #02)",
    client: "SEPCO-III / Rabigh Electrical Co.",
    location: "Beside Rabigh Power Plant, KSA",
    period: "2011–2012",
    status: "completed",
    detail: "Fabrication, welding & erection of high-pressure/temperature piping for 2 boiler units. SS (½\"–20\"), CS (½\"–32\"), Alloy Steel, Plastic-Lined Steel, UPVC pipes. ~18,000 inch-dia welding total. 600+ valves, 100% RT & hydrostatic testing.",
    tags: ["Power Plant", "Mechanical", "Piping"],
    image: "/images/projects/p47.jpeg",
  },
  {
    id: 12, region: "KSA", category: "Industrial",
    title: "Used Lube-Oil Refining Factory",
    client: "Bashir Ahmad Dost Mohammed (BDM)",
    location: "Rabigh Industrial Area, KSA",
    period: "2009–2010",
    status: "completed",
    detail: "72 tons/day capacity — complete turnkey. Civil (buildings, foundations, roads), Mechanical (6 raw + 8 intermediate + 2 fuel storage tanks, WFE, exchangers, reactors, boilers), Electrical & Instrumentation (panels, generators, lightning protection, grounding). Commissioning and operation.",
    tags: ["Turnkey", "Refinery", "Industrial"],
    image: "/images/projects/p48.jpeg",
  },
  {
    id: 13, region: "KSA", category: "Civil",
    title: "Edible Oil Refinery — AFIA International",
    client: "AFIA International (SAVOLA Group)",
    location: "Jeddah, KSA",
    period: "2015",
    status: "completed",
    detail: "1000-MTD Edible Oil Refinery. Installation, testing & commissioning of piping (CS & SS) — ~20,000 inch-dia welding, 10,000 LM pipe. Electrical (cable trays, power cables) and Instrumentation (control cables, instruments, junction boxes, field panels).",
    tags: ["Industrial", "Piping", "E&I"],
    image: "/images/projects/p49.jpeg",
  },
  {
    id: 14, region: "KSA", category: "Civil",
    title: "R.O Plant & 3KM Water Pipeline",
    client: "Emaar KAEC / Al-Taaqa / Seven Seas Water",
    location: "King Abdullah Economic City, Rabigh",
    period: "2015",
    status: "completed",
    detail: "R.O Plant: RCC pump vaults, FRP water tanks, UPVC/CPVC piping, instruments, MCC/MCB panels, transformers. Plus 3KM underground pipeline: 12\" UPVC Class-5 (1900m) + 16\" Ductile Iron (1200m), hydrostatic test, disinfection.",
    tags: ["Civil", "Pipeline", "Industrial"],
    image: "/images/projects/p50.jpeg",
  },
  {
    id: 15, region: "KSA", category: "Pipeline",
    title: "YMML Tap-Off Stations",
    client: "SINOPEC / SWCC",
    location: "Yanbu-Madina, KSA",
    period: "2013–2015",
    status: "completed",
    detail: "Construction of 12 Tap-Off Stations — Foundation excavation, heavy concrete structures, drainage systems. Plus Surge Station: 4.5 million litre reservoir, inlet shaft and associated structures.",
    tags: ["Pipeline", "Civil", "SINOPEC"],
    image: "/images/projects/p52.jpeg",
  },
  {
    id: 16, region: "KSA", category: "Mechanical",
    title: "Yanbu Cement Power Plant Extension",
    client: "Yanbu Cement Factory / C.E.M.C / MAN-Diesel",
    location: "Yanbu, KSA",
    period: "2010",
    status: "completed",
    detail: "~9,000m piping (8\"–12\"), structural steel, air-filtering house, 7 fuel storage tanks with dike-wall, overhead crane. Electrical: LV/MV cables, switchgear, 2 transformers, UPS, relay & control panels, lightning protection, grounding.",
    tags: ["Power Plant", "Mechanical", "Electrical"],
    image: "/images/projects/p53.jpeg",
  },
  {
    id: 17, region: "KSA", category: "Industrial",
    title: "Margarine & Shortening Plant",
    client: "International Food Industries Co. (IFI)",
    location: "Jeddah, KSA",
    period: "2015",
    status: "completed",
    detail: "Complete Margarine & Shortening Production Lines, Packaging Lines, Robot Palletizer utilities, all equipment/accessories/instruments. Plus: 2 boilers, boiler piping, 2 skid-mounted R.O plants.",
    tags: ["Industrial", "Food Processing", "Turnkey"],
    image: "/images/projects/p76.jpeg",
  },
  {
    id: 16, region: "KSA", category: "Industrial",
    title: "CO2 Plant — AHG Riyadh",
    client: "Abdullah Hashim Industrial Gases (AHG)",
    location: "Riyadh, KSA",
    period: "2012",
    status: "completed",
    detail: "CO2 Plant for Abdullah Hashim Industrial Gases & Equipments Co. Ltd. in Riyadh. Complete civil, mechanical, electrical and instrumentation works including commissioning.",
    tags: ["Industrial", "E&I", "AHG"],
    image: "/images/projects/p75.jpeg",
  },
  {
    id: 17, region: "KSA", category: "Mechanical",
    title: "ARAMCO LUBREF — Maintenance Shutdown",
    client: "Saudi Aramco / LUBREF",
    location: "KSA",
    period: "2013–2016",
    status: "completed",
    detail: "Industrial maintenance and shutdown works at ARAMCO Lubricating Oil Refining Company (LUBREF). Piping repair, equipment overhaul, and mechanical maintenance services.",
    tags: ["Maintenance", "ARAMCO", "Shutdown"],
    image: "/images/projects/p87.jpeg",
  },
  {
    id: 18, region: "KSA", category: "Civil",
    title: "SAVOLA United Sugar Plant — Civil & MEP",
    client: "SAVOLA United Sugar Co. (USC)",
    location: "Jeddah, KSA",
    period: "2015",
    status: "completed",
    detail: "Electro-mechanical and civil works at SAVOLA United Sugar Plant: steel-framed structures, air conditioning units, concrete foundations and concrete roads.",
    tags: ["Civil", "MEP", "Industrial"],
    image: "/images/projects/p53.jpeg",
  },
  {
    id: 19, region: "KSA", category: "Civil",
    title: "SAVOLA AFIA — Extension Works",
    client: "AFIA International (SAVOLA Group), Jeddah",
    location: "Jeddah, KSA",
    period: "2015",
    status: "completed",
    detail: "Dismantling & civil restructuring: removal of existing structure, block & floor works; relocation of chillers, HVACs, air compressors; steel structure building construction; epoxy flooring, new sewerage, electrical and painting works.",
    tags: ["Civil", "Industrial", "SAVOLA"],
    image: "/images/projects/p49.jpeg",
  },
  {
    id: 20, region: "KSA", category: "Pipeline",
    title: "SWCC Al-Jubail — Fuel Gas Line Replacement",
    client: "SWCC / MIJAJCO",
    location: "Al-Jubail Plant, KSA",
    period: "2013–2014",
    status: "completed",
    detail: "Replacement of Fuel Gas Lines for Phase-2B Boilers (Unit #81–86, 6 units) at SWCC Al-Jubail Plant. Carbon steel piping ½\"–14\" dia. — scaffolding, isolation, cutting, fabrication and erection of new piping.",
    tags: ["Pipeline", "SWCC", "Mechanical"],
    image: "/images/projects/p46.jpeg",
  },
];

const filters = ["All", "Pakistan", "KSA", "Civil", "Mechanical", "Industrial", "Pipeline"];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const filtered = projects.filter((p) => {
    if (active === "All") return true;
    return p.region === active || p.category === active;
  });

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "80px 80px"}}>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#DC2626]/3 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Our Work</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-text font-[var(--font-heading)] mb-6">
            Our <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-text-muted text-xl leading-relaxed">
            30+ projects across Saudi Arabia and 8+ major projects in Pakistan — from pipelines to power plants.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {[
              { n: "30+", l: "KSA Projects" }, { n: "8+", l: "Pakistan Projects" },
              { n: "15+", l: "Major Clients" }, { n: "20+", l: "Years Experience" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-3xl font-black text-[#DC2626] font-[var(--font-heading)]">{s.n}</div>
                <div className="text-text-muted text-sm">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-20 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {filters.map((f) => (
              <button
                key={f}
                id={`filter-${f.toLowerCase()}`}
                onClick={() => setActive(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active === f
                    ? "bg-[#DC2626] text-white shadow-lg shadow-red-900/40"
                    : "glass border border-[#DC2626]/20 text-text-muted hover:border-[#DC2626]/50 hover:text-text"
                }`}
              >
                {f}
                {f !== "All" && (
                  <span className="ml-2 text-xs opacity-70">
                    ({projects.filter((p) => p.region === f || p.category === f).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="group glass rounded-2xl overflow-hidden border border-[#DC2626]/10 hover:border-[#DC2626]/40 card-hover flex flex-col">
                {/* Photo header */}
                <div className="relative h-48 w-full overflow-hidden border-b border-slate/30 bg-slate-100">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-dark/90 backdrop-blur text-[#DC2626] text-xs font-bold rounded-full border border-[#DC2626]/20">{p.category}</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="text-lg bg-dark/90 backdrop-blur rounded-full px-2 py-1 border border-slate/10 flex items-center gap-1.5">
                      {p.region === "Pakistan" ? "🇵🇰" : "🇸🇦"}
                      {p.status === "active" && (
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-text font-bold text-lg font-[var(--font-heading)] mb-1 group-hover:text-[#DC2626] transition-colors duration-300">{p.title}</h3>
                  <p className="text-[#DC2626] text-sm font-medium mb-1">{p.client}</p>
                  <p className="text-text-muted text-xs mb-4">📍 {p.location} · 📅 {p.period}</p>

                  <p className="text-text-muted text-sm leading-relaxed mb-5 flex-1">{p.detail}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-dark-3 text-text-muted text-xs rounded-md border border-slate">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-text-muted text-lg">No projects found for this filter.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
