export const metadata = {
  title: "Services | ADAN Construction Services",
  description: "ADAN Construction Services offers Civil Construction, Mechanical Works, Electrical Works, and Instrumentation for residential, commercial and industrial projects in Pakistan and Saudi Arabia.",
};

const services = [
  {
    id: "civil",
    title: "Civil Construction",
    icon: "🏗️",
    tagline: "From foundations to finishing",
    desc: "We deliver complete civil construction solutions for residential, commercial, and industrial projects. With vast experience in both Pakistan and Saudi Arabia, our team handles everything from grey structure to interior finishes.",
    capabilities: [
      "Residential Houses & Villas (Grey + Finishes)",
      "Commercial Plazas & Multi-Storey Buildings",
      "Overhead Water Tanks (OHWTs)",
      "Heavy Concrete Structures & Foundations",
      "RCC Structures (Raft, Columns, Beams, Slabs)",
      "Block Works & Plastering",
      "Tiles, Marble & Paint Works",
      "Aluminum Windows & Safety Grills",
      "Road & Infrastructure Development",
      "Masonry, Drainage & Site Development",
      "Office Renovation — Interior & Exterior",
      "Horticulture & Landscaping",
    ],
    projects: ["Overhead Water Tanks — NLC/RUDA (150,000 gal, 108 ft)", "Zubaida Heights Plaza — 40,000 Sft Turnkey", "DHA Lahore Residential Houses"],
    stat: "8+ Pakistan Projects",
  },
  {
    id: "mechanical",
    title: "Mechanical Works",
    icon: "⚙️",
    tagline: "Precision engineering for industry",
    desc: "Our certified mechanical team specialises in industrial piping, structural fabrication, equipment installation, and maintenance shutdowns. We serve petroleum, power generation, and chemical processing industries.",
    capabilities: [
      "Carbon Steel, Stainless Steel & Alloy Piping",
      "Plastic-Lined Steel & UPVC Piping",
      "Pipe Fabrication, Welding & Erection",
      "Equipment Installation & Commissioning",
      "Hydrostatic Testing & Radiographic Testing (100% RT)",
      "Pre & Post Weld Heat Treatment (PWHT)",
      "Industrial Maintenance & Shutdown Works",
      "Storage Tank Fabrication & Erection",
      "Hot-Tapping, Mothballing & Pigging",
      "Structural Steel Fabrication",
      "Insulation & Cladding",
      "External Protective Coating",
      "HVAC — Heating, Ventilation & Air Conditioning",
      "Firefighting Works & Energy Optimization",
    ],
    projects: ["SWCC 16\" Fuel Oil Pipeline (38 KM, 55 bars)", "SEPCO-III IPP Boiler Piping (Rabigh Power Plant)", "Lube Oil Refinery — Rabigh (72 tons/day Turnkey)"],
    stat: "100% RT Certified",
  },
  {
    id: "electrical",
    title: "Electrical Works",
    icon: "⚡",
    tagline: "Powering industrial operations",
    desc: "Complete electrical installation services from cable trays to switchgear, fire alarm systems to generators. We have executed large-scale electrical projects for power plants, industrial facilities and commercial buildings.",
    capabilities: [
      "HV / MV / LV Cable Installation",
      "Cable Trays, Conduits & Duct Banks",
      "LV & MV Switchgear Installation",
      "Distribution Boards (DB) & Control Panels",
      "Power & Control Cable Termination & Jointing",
      "Transformers Installation & Testing",
      "Generators & Backup Power Systems",
      "Grounding / Earthing Systems (Cad Welding)",
      "Lightning Protection Systems",
      "UPS Systems",
      "Fire Alarm & Firefighting Systems (incl. Halon Gas)",
      "Industrial Machinery & Automation",
    ],
    projects: ["Air Separation Plant E&I — AHG Jazan", "Yanbu Cement Factory Power Plant Extension", "Used Lube-Oil Refinery Electrical Works"],
    stat: "Complete Substation Capability",
  },
  {
    id: "instrumentation",
    title: "Instrumentation",
    icon: "🎛️",
    tagline: "Control systems & plant commissioning",
    desc: "We handle all instrumentation works from pneumatic piping to control panels, process plant commissioning to decommissioning. Our team has delivered complete turnkey industrial plants.",
    capabilities: [
      "Control System Installation",
      "Pneumatic Piping Systems",
      "Control Valve Installation & Commissioning",
      "Instrument Cabling, Jointing & Termination",
      "Field Panel & Junction Box Installation",
      "PLC Room & Control Room Setup",
      "Commissioning & Decommissioning",
      "Plant Start-up & Operation Support",
      "Process Plant Instrumentation",
      "Safety Instrumentation Systems",
    ],
    projects: ["Air Separation Plant — Full Commissioning (AHG)", "Margarine & Shortening Plant — IFI Jeddah", "R.O Plant Installation @ KAEC — Emaar"],
    stat: "Full Plant Turnkey",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "80px 80px"}}>
        </div>
        <div className="absolute top-1/2 right-0 w-[600px] h-[400px] bg-[#DC2626]/3 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">What We Offer</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-text font-[var(--font-heading)] mb-6">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-text-muted text-xl leading-relaxed">
            Complete engineering solutions across Civil, Mechanical, Electrical & Instrumentation disciplines — from concept to commissioning.
          </p>
        </div>
      </section>

      {/* Services detail */}
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`py-24 ${i % 2 === 0 ? "bg-dark-2" : "bg-dark"} relative overflow-hidden`}>
          {i % 2 === 0 && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#DC2626]/3 rounded-full blur-[100px] pointer-events-none"></div>}
          {i % 2 !== 0 && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#DC2626]/3 rounded-full blur-[100px] pointer-events-none"></div>}

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${i % 2 !== 0 ? "lg:grid-flow-col-dense" : ""}`}>
              {/* Content */}
              <div className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="text-4xl">{s.icon}</span>
                  <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">{s.tagline}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-text font-[var(--font-heading)] mb-4">{s.title}</h2>
                <p className="text-text-muted leading-relaxed mb-8 text-lg">{s.desc}</p>

                {/* Stat badge */}
                <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-full mb-8">
                  <span className="w-2 h-2 bg-[#DC2626] rounded-full animate-pulse"></span>
                  <span className="text-[#DC2626] text-sm font-bold">{s.stat}</span>
                </div>

                {/* Featured projects */}
                <div>
                  <div className="text-[#64748B] text-xs font-bold tracking-widest uppercase mb-4">Notable Projects</div>
                  <div className="space-y-3">
                    {s.projects.map((p) => (
                      <div key={p} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></div>
                        </div>
                        <span className="text-text-muted text-sm">{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Capabilities grid */}
              <div className={i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="glass rounded-2xl p-8 border border-[#DC2626]/15">
                  <div className="text-[#DC2626] text-xs font-bold tracking-widest uppercase mb-6">Core Capabilities</div>
                  <div className="grid grid-cols-1 gap-3">
                    {s.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-3 py-2 border-b border-[#DC2626]/5 last:border-0 group">
                        <svg className="w-4 h-4 text-[#DC2626] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-text-muted text-sm group-hover:text-text transition-colors duration-200">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Safety & QA/QC section */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Our Standards</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-4xl font-black text-text">Safety & Quality Assurance</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-8 border border-[#DC2626]/15">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-text font-bold text-2xl mb-4">Health, Safety & Loss Prevention</h3>
              <ul className="space-y-3 text-text-muted text-sm">
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Weekly safety meetings chaired by Project Manager</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Regular site safety inspections</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> All employees trained in safety procedures</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Weekly safety reports & statistical analysis</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> First Aid training & emergency procedures</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Sub-contractor compliance monitoring</li>
              </ul>
            </div>
            <div className="glass rounded-2xl p-8 border border-[#DC2626]/15">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-text font-bold text-2xl mb-4">QA/QC Program</h3>
              <ul className="space-y-3 text-text-muted text-sm">
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Procurement phase quality control</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Client specification compliance verification</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> QC inspection checklists approved by management</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Regular inspection reports & corrective actions</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> Random shipment quality checks</li>
                <li className="flex gap-3"><span className="text-[#DC2626]">✓</span> 100% RT/DPT for critical weld joints</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
