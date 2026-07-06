import Link from "next/link";

const services = ["Civil Construction", "Mechanical Works", "Electrical Works", "Instrumentation", "Industrial Projects", "Piping & Pipeline"];
const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080A0E] border-t border-[#1E293B] relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "60px 60px"}}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#DC2626] rounded-full flex items-center justify-center shadow-lg shadow-red-900/50">
                <span className="text-white font-black text-lg">A</span>
              </div>
              <div>
                <div className="text-white font-black text-xl tracking-widest font-[var(--font-heading)]">ADAN</div>
                <div className="text-[#64748B] text-[9px] tracking-[0.3em] uppercase">Construction Services</div>
              </div>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed mb-6">
              &quot;Solution Through Professionalism&quot; — Delivering quality civil, mechanical & industrial construction since 2005.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#DC2626] font-semibold tracking-widest uppercase">
              <span className="w-8 h-0.5 bg-[#DC2626]"></span>
              Quality | Commitment | Safety
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-3">
              <span className="w-4 h-0.5 bg-[#DC2626]"></span>
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-[#64748B] text-sm hover:text-[#DC2626] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-[#DC2626] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-3">
              <span className="w-4 h-0.5 bg-[#DC2626]"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[#64748B] text-sm hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-[#DC2626] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 flex items-center gap-3">
              <span className="w-4 h-0.5 bg-[#DC2626]"></span>
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <div className="text-[#DC2626] text-xs font-semibold tracking-wider uppercase mb-1">Lahore Office</div>
                <p className="text-[#64748B] text-sm leading-relaxed">Office #201, Zubaida Heights, 118-121 Nishtar Commercial, Bahria Town Lahore</p>
              </li>
              <li>
                <div className="text-[#DC2626] text-xs font-semibold tracking-wider uppercase mb-1">Phone</div>
                <a href="tel:+923217802099" className="text-[#64748B] text-sm hover:text-white transition-colors">+92 321 7802099</a>
              </li>
              <li>
                <div className="text-[#DC2626] text-xs font-semibold tracking-wider uppercase mb-1">Email</div>
                <a href="mailto:info@adanco.pk" className="text-[#64748B] text-sm hover:text-white transition-colors">info@adanco.pk</a>
              </li>
              <li>
                <div className="text-[#DC2626] text-xs font-semibold tracking-wider uppercase mb-1">KSA Office</div>
                <p className="text-[#64748B] text-sm">Madina Road, Jeddah, KSA</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#DC2626]/30 to-transparent mb-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#475569] text-sm">© 2025 ADAN Construction Services. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[#475569] text-xs">
            <span>PEC Registered</span>
            <span className="w-1 h-1 bg-[#475569] rounded-full"></span>
            <span>C2 Category</span>
            <span className="w-1 h-1 bg-[#475569] rounded-full"></span>
            <a href="https://www.adanco.pk" className="hover:text-white transition-colors">www.adanco.pk</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
