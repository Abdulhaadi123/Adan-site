export const metadata = {
  title: "About Us | ADAN Construction Services",
  description: "Learn about ADAN Construction Services — our history since 2005, CEO message, engineering team, and multinational experience across Pakistan and Saudi Arabia.",
};

const team = [
  { name: "Shabir Ahmad Chatha Saifi", role: "Chief Executive Officer", discipline: "Civil Engineer", initials: "SA" },
  { name: "Muhammad Ahmad Chatha Saifi", role: "Project Engineer", discipline: "Mechanical Engineer", initials: "MA" },
  { name: "Ali Raza", role: "Project Engineer", discipline: "Associate Civil Engineer", initials: "AR" },
  { name: "Muhammad Nadeem", role: "Project Engineer", discipline: "Associate Civil Engineer", initials: "MN" },
  { name: "Muhammad Irfan", role: "Site Engineer", discipline: "Associate Civil Engineer", initials: "MI" },
];

const timeline = [
  { year: "2005", title: "Foundation", desc: "Company operations commenced in Lahore, Pakistan. Initial focus on residential and commercial construction in DHA, Cantonment areas, Wapda Town." },
  { year: "2008", title: "PEC Registration", desc: "Formally registered with Pakistan Engineering Council (PEC) under the name ADAN CONSTRUCTION SERVICES in C2 category." },
  { year: "2009", title: "KSA Expansion", desc: "Entered a strategic Joint Venture agreement with M/S Bashir Ahmad Dost Muhammed Est. (BDM) — began operations in the Kingdom of Saudi Arabia." },
  { year: "2010–2016", title: "KSA Peak Operations", desc: "Delivered 30+ major industrial, pipeline, civil, and mechanical projects for ARAMCO, SWCC, SEPCO-III, AHG, Emaar, and more." },
  { year: "2021", title: "Pakistan Re-Launch", desc: "Re-established Pakistan operations after 12 years of multinational experience. Now handling large-scale plazas, OHWT, and residential projects." },
  { year: "2023–Present", title: "Active Growth", desc: "Currently executing NLC/RUDA Overhead Water Tanks, Zubaida Heights completion, and multiple residential projects in Bahria Town Lahore." },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-32 pb-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "80px 80px"}}>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#DC2626]/3 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Our Story</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-text font-[var(--font-heading)] mb-6 leading-tight">
            About <span className="text-gradient">ADAN</span><br />Construction
          </h1>
          <p className="text-text-muted text-xl leading-relaxed">
            Two decades of engineering excellence — building infrastructure across Pakistan and Saudi Arabia with uncompromising quality.
          </p>
        </div>
      </section>

      {/* ── CEO Message ── */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* CEO Photo Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/40 border border-slate-200/50">
                <img
                  src="/images/ceo.jpeg"
                  alt="Engr. Shabir Ahmad Chatha Saifi - CEO"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent flex flex-col justify-end p-6">
                  <div className="text-white font-bold text-lg leading-tight font-[var(--font-heading)]">Engr. Shabir Ahmad Chatha Saifi</div>
                  <div className="text-[#DC2626] text-xs font-semibold uppercase mt-0.5 tracking-wider">Chief Executive Officer · Civil Engineer</div>
                </div>
              </div>
            </div>

            {/* CEO Message Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#DC2626]"></span>
                <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Leadership Message</span>
              </div>
              <h2 className="text-4xl font-black text-text font-[var(--font-heading)] mb-8">Message from the Chief Executive</h2>
              <blockquote className="border-l-4 border-[#DC2626] pl-6 mb-8">
                <p className="text-text-muted text-lg leading-relaxed italic">
                  &ldquo;Country is our home, nation is our family and Islam is our code of life. We are indomitably set to work for our country &amp; nation under the directions of Islam. Whoever we may deal with, and wherever we may operate, we are committed to do so lawfully, ethically and with integrity.&rdquo;
                </p>
              </blockquote>
              <p className="text-text-muted leading-relaxed mb-6">
                As part of this commitment, all forms of bribery and corruption are unacceptable and will not be tolerated. We must not, and we must ensure that any third party acting on our behalf does not, act corruptly in our dealings with any other person.
              </p>
              <div className="text-text-muted leading-relaxed font-bold tracking-wide uppercase text-sm border-t border-slate/60 pt-4">
                &ldquo;Building our nation on strong footings by delivering the quality works. TO ACCOMPLISH, WE ARE COMMITTED.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626]/3 via-transparent to-[#DC2626]/3"></div>
        <div className="max-w-5xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Mission Statement</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <div className="glass-dark rounded-2xl p-12 border border-[#DC2626]/20">
            <div className="text-[#DC2626] text-6xl font-black font-[var(--font-heading)] opacity-10 mb-4">&ldquo;</div>
            <p className="text-3xl md:text-4xl font-black text-text leading-tight mb-6">
              SOLUTION THROUGH PROFESSIONALISM
            </p>
            <p className="text-text-muted text-lg leading-relaxed max-w-3xl mx-auto">
              Our mission and commitment is to provide services to our valued clients based on our well-established vast and variety of experiences and Professional Engineering by means of Maintenance &amp; Construction Excellence — and at the same time with a marked competitive edge to the entire satisfaction of the clientele.
            </p>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Our Journey</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text">Company History</h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#DC2626]/40 to-transparent hidden md:block"></div>
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div key={item.year} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`md:w-1/2 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="glass rounded-2xl p-6 border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all duration-300">
                      <div className="text-[#DC2626] font-black text-2xl font-[var(--font-heading)] mb-2">{item.year}</div>
                      <h3 className="text-text font-bold text-xl mb-3">{item.title}</h3>
                      <p className="text-[#64748B] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden md:flex w-4 h-4 bg-[#DC2626] rounded-full border-4 border-dark-2 flex-shrink-0 shadow-[0_0_12px_rgba(220,38,38,0.4)] z-10"></div>
                  <div className="md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">The Experts</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text mb-4">Our Engineering Team</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              &ldquo;Old heads on new shoulders — our young &amp; dedicated engineering team has the capability to perform all kinds of projects.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {team.map((member) => (
              <div key={member.name} className="group glass rounded-2xl p-6 text-center border border-[#DC2626]/10 hover:border-[#DC2626]/40 card-hover">
                <div className="w-16 h-16 bg-gradient-to-br from-[#DC2626] to-[#B91C1C] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-900/40 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-shadow">
                  <span className="text-white font-black text-xl font-[var(--font-heading)]">{member.initials}</span>
                </div>
                <h3 className="text-text font-bold text-sm mb-1 leading-snug">{member.name}</h3>
                <div className="text-[#DC2626] text-xs font-semibold mb-1">{member.role}</div>
                <div className="text-[#64748B] text-xs">{member.discipline}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plant, Equipment & Resources ── */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Capabilities</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text mb-4">Plant, Equipment & Vehicles</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              ADANCO owns a comprehensive inventory of machinery, pipes, structural folding materials, and tools to execute projects seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Column 1 - Machinery & Tools */}
            <div className="glass rounded-2xl p-6 border border-[#DC2626]/10 lg:col-span-2">
              <h3 className="text-text font-bold text-lg font-[var(--font-heading)] mb-6 flex items-center gap-2">
                <span className="text-lg">⚙️</span> Plant Machinery & Industrial Tools
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-text-muted">
                  <thead>
                    <tr className="border-b border-[#DC2626]/20 text-[#DC2626] font-bold">
                      <th className="pb-3 w-12">#</th>
                      <th className="pb-3">Equipment / Tool Name</th>
                      <th className="pb-3 text-right">Quantity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate/30">
                    {[
                      { name: "Welding Machine (Electric)", qty: "1" },
                      { name: "De-Watering Pump", qty: "1" },
                      { name: "Hilti Heavy Demolition Machines", qty: "2" },
                      { name: "Termite Spray Machine", qty: "1" },
                      { name: "Heavy Duty Hammer Drills", qty: "3" },
                      { name: "Angle Grinders", qty: "3" },
                      { name: "Cutter Machines", qty: "2" },
                      { name: "Jumper for Soil Compaction", qty: "1" },
                      { name: "Auto Level Machine & Tripod Set", qty: "1" },
                      { name: "Halogen Lighting Sets for Night Shifts", qty: "4" },
                      { name: "Site Tents for Labor Camp", qty: "2" },
                      { name: "Steel Wheel Barrows", qty: "15" },
                      { name: "Hand Shovels & Allied Excavation Tools", qty: "20" },
                    ].map((item, idx) => (
                      <tr key={item.name} className="hover:bg-slate/30 transition-colors">
                        <td className="py-2.5 font-semibold text-text">{idx + 1}</td>
                        <td className="py-2.5 text-text font-medium">{item.name}</td>
                        <td className="py-2.5 text-right font-bold text-[#DC2626]">{item.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Column 2 - Folding & Piping Materials + Vehicles */}
            <div className="space-y-8">
              {/* Folding Material */}
              <div className="glass rounded-2xl p-6 border border-[#DC2626]/10">
                <h3 className="text-text font-bold text-lg font-[var(--font-heading)] mb-6 flex items-center gap-2">
                  <span className="text-lg">🪜</span> Shuttering & Scaffolding
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Scaffolding Pipe (18-20 ft)", val: "1,200 Pcs" },
                    { label: "Scaffolding Pipe (12-16 ft)", val: "500 Pcs" },
                    { label: "Scaffolding Pipe (10-12 ft)", val: "1,000 Pcs" },
                    { label: "Scaffolding Pipe (4-9 ft)", val: "750 Pcs" },
                    { label: "Joint Clamps / Couplers", val: "10,000 Pcs" },
                    { label: "Steel Girders (12-14 ft)", val: "500 Pcs" },
                    { label: "Steel Shuttering Plates (various sizes)", val: "150 Pcs" },
                    { label: "Wooden Battens, Plywood & Allied Materials", val: "~2,000 Pcs" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center border-b border-slate/30 pb-2 last:border-0 last:pb-0">
                      <span className="text-text-muted text-xs font-semibold">{item.label}</span>
                      <span className="text-text font-bold text-sm text-right">{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logistics & Vehicles */}
              <div className="glass rounded-2xl p-6 border border-[#DC2626]/10">
                <h3 className="text-text font-bold text-lg font-[var(--font-heading)] mb-6 flex items-center gap-2">
                  <span className="text-lg">🚗</span> Logistics & Vehicles
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Honda BR-V (Logistics Support Vehicles)", qty: "2" },
                    { name: "Motor Cycles (Field Supervisors / Inspectors)", qty: "4" },
                    { name: "Cycles for Chowkidars / Watchmen", qty: "3" },
                  ].map((item) => (
                    <div key={item.name} className="flex justify-between items-center border-b border-slate/30 pb-2 last:border-0 last:pb-0">
                      <span className="text-text-muted text-xs font-semibold max-w-[80%]">{item.name}</span>
                      <span className="text-[#DC2626] font-bold text-sm">{item.qty}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="py-20 bg-dark-2 border-y border-slate">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Credentials</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-3xl font-black text-text">Registrations &amp; Certifications</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { title: "PEC Registration", sub: "Pakistan Engineering Council · C2 Category · 2025", icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg> },
              { title: "NTM Certificate", sub: "National Tax & Management Certification", icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
              { title: "Chamber of Commerce", sub: "Membership Certificate · Lahore", icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
              { title: "PETRO RABIGH", sub: "Vendor Registration · Kingdom of Saudi Arabia", icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
            ].map((cert) => (
              <div key={cert.title} className="glass rounded-xl p-6 text-center border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#DC2626]/10 flex items-center justify-center text-[#DC2626] mx-auto mb-4">{cert.icon}</div>
                <h3 className="text-text font-bold text-sm mb-2">{cert.title}</h3>
                <p className="text-[#64748B] text-xs leading-relaxed">{cert.sub}</p>
              </div>
            ))}
          </div>

          {/* Clients */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Our Clients</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-3xl font-black text-text mb-2">Trusted By Industry Leaders</h2>
            <p className="text-text-muted text-sm">Pakistan &amp; Kingdom of Saudi Arabia</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pakistan Clients */}
            <div className="glass rounded-2xl p-8 border border-[#DC2626]/10">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl">🇵🇰</span>
                <h3 className="text-text font-bold text-lg">Pakistan Clients</h3>
              </div>
              <div className="space-y-3">
                {[
                  "NLC — National Logistics Corporation",
                  "BDM Group Pakistan",
                  "Asif Malik — CEO, US Danum Group",
                  "Asif Saddique Group (ASG)",
                  "Basit Habib — COO, Mughal Steel Group",
                  "Muhammad Afzal Butt — Sr. Manager Projects, SEPCO-III",
                  "Mian Brothers (MBS)",
                  "Mian Ahmad Virk — Advocate UK",
                  "Private Residential Clients — DHA, Cantonment, Bahria Town",
                ].map((c) => (
                  <div key={c} className="flex items-center gap-3 py-2 border-b border-slate/20 last:border-0">
                    <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full flex-shrink-0"></div>
                    <span className="text-text-muted text-sm">{c}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* KSA Clients */}
            <div className="glass rounded-2xl p-8 border border-[#DC2626]/10">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl">🇸🇦</span>
                <h3 className="text-text font-bold text-lg">KSA Clients</h3>
              </div>
              <div className="space-y-3">
                {[
                  "Saudi Aramco — LUBEREF (Lubricating Oil Refining Co.)",
                  "Saline Water Conversion Corporation (SWCC)",
                  "SEPCO-III — Independent Power Plant Co.",
                  "Abdullah Hashim Industrial Gases (AHG)",
                  "SAVOLA Group — AFIA International & United Sugar Co.",
                  "SADAF — Saudi Arabian Fertilizers Co.",
                  "SINOPEC-III",
                  "Saudi Electricity Co. (SEC)",
                  "PETRO RABIGH — Vendor Registered",
                  "ALSTOM Power — Saudi Arabia",
                  "Yusuf Bin Ahmed Kanoo Group",
                  "Emaar — King Abdullah Economic City",
                  "National Highways Authority (NHA) — KSA",
                  "Ministry of Defense — KSA",
                  "Gulf Star Factory for Petroleum Industries",
                  "Other renowned Local & Multinational Organizations",
                ].map((c) => (
                  <div key={c} className="flex items-center gap-3 py-2 border-b border-slate/20 last:border-0">
                    <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full flex-shrink-0"></div>
                    <span className="text-text-muted text-sm">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
