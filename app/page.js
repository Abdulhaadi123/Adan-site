"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/* ─── Animated Counter ─── */
function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── Section Title ─── */
function SectionTitle({ tag, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="h-px w-8 bg-[#DC2626]"></span>
        <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">{tag}</span>
        <span className="h-px w-8 bg-[#DC2626]"></span>
      </div>
      <h2 className="text-4xl md:text-5xl font-black text-text font-[var(--font-heading)] mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
    </div>
  );
}

/* ─── Client Logo Component ─── */
const clientLogos = [
  {
    name: "Saudi Aramco",
    customSvg: (
      <svg className="h-8 w-auto text-[#00853F]" viewBox="0 0 120 30" fill="currentColor">
        <path d="M15 5 C18 10 22 15 25 22 C22 21 18 20 15 20 C12 20 8 21 5 22 C8 15 12 10 15 5 Z" fill="#00853F"/>
        <text x="32" y="19" fill="#0F172A" fontWeight="900" fontSize="12" fontFamily="var(--font-heading)">aramco</text>
      </svg>
    )
  },
  {
    name: "SWCC",
    customSvg: (
      <svg className="h-8 w-auto text-[#0066B2]" viewBox="0 0 100 30" fill="currentColor">
        <path d="M15 5 C15 5, 23 13, 23 18 A8 8 0 0 1 7 18 A8 8 0 0 1 15 5 Z" fill="#0066B2"/>
        <path d="M7 21 C12 21, 14 23, 19 23 C24 23, 26 21, 31 21" stroke="#00A859" strokeWidth="2" fill="none"/>
        <text x="35" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">SWCC</text>
      </svg>
    )
  },
  {
    name: "SEPCO-III",
    customSvg: (
      <svg className="h-8 w-auto" viewBox="0 0 110 30" fill="currentColor">
        <rect x="5" y="5" width="8" height="20" fill="#0055A5" rx="1"/>
        <rect x="15" y="10" width="8" height="15" fill="#D22027" rx="1"/>
        <rect x="25" y="5" width="8" height="20" fill="#0055A5" rx="1"/>
        <text x="38" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">SEPCO III</text>
      </svg>
    )
  },
  {
    name: "NLC Pakistan",
    customSvg: (
      <svg className="h-8 w-auto text-[#007A3E]" viewBox="0 0 100 30" fill="currentColor">
        <circle cx="12" cy="15" r="8" fill="#007A3E"/>
        <path d="M8 15 H16 M12 11 V19 M9 12 L15 18 M9 18 L15 12" stroke="#FFFFFF" strokeWidth="1"/>
        <path d="M12 8 L18 15 L12 22" fill="none" stroke="#D22027" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="28" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">NLC</text>
      </svg>
    )
  },
  {
    name: "LUBEREF",
    customSvg: (
      <svg className="h-8 w-auto text-[#005A9C]" viewBox="0 0 110 30" fill="currentColor">
        <path d="M15 5 C15 5, 23 13, 23 18 A8 8 0 0 1 7 18 A8 8 0 0 1 15 5 Z" fill="#005A9C"/>
        <text x="35" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">LUBEREF</text>
      </svg>
    )
  },
  {
    name: "AHG",
    customSvg: (
      <svg className="h-8 w-auto text-[#D22630]" viewBox="0 0 100 30" fill="currentColor">
        <text x="5" y="20" fill="#D22630" fontWeight="900" fontSize="16" fontFamily="var(--font-heading)" letterSpacing="1">AHG</text>
        <line x1="5" y1="24" x2="42" y2="24" stroke="#64748B" strokeWidth="2"/>
      </svg>
    )
  },
  {
    name: "Petro Rabigh",
    customSvg: (
      <svg className="h-8 w-auto" viewBox="0 0 130 30" fill="currentColor">
        <circle cx="15" cy="15" r="9" fill="#0F75BC"/>
        <circle cx="20" cy="15" r="5" fill="#00A859"/>
        <text x="35" y="19" fill="#0F172A" fontWeight="900" fontSize="10" fontFamily="var(--font-heading)">PETRO RABIGH</text>
      </svg>
    )
  },
  {
    name: "SADAF",
    customSvg: (
      <svg className="h-8 w-auto" viewBox="0 0 100 30" fill="currentColor">
        <rect x="5" y="5" width="22" height="20" fill="#0055A5" rx="2"/>
        <text x="9" y="19" fill="#FFFFFF" fontWeight="900" fontSize="10" fontFamily="var(--font-heading)" letterSpacing="0.5">sabic</text>
        <text x="32" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">SADAF</text>
      </svg>
    )
  },
  {
    name: "BDM Group",
    customSvg: (
      <svg className="h-8 w-auto text-[#1E3D59]" viewBox="0 0 120 30" fill="currentColor">
        <rect x="5" y="10" width="7" height="11" fill="#1E3D59" rx="1"/>
        <rect x="14" y="5" width="7" height="16" fill="#FF6F3C" rx="1"/>
        <rect x="23" y="12" width="7" height="9" fill="#1E3D59" rx="1"/>
        <text x="35" y="19" fill="#0F172A" fontWeight="900" fontSize="10" fontFamily="var(--font-heading)">BDM GROUP</text>
      </svg>
    )
  },
  {
    name: "Emaar KAEC",
    customSvg: (
      <svg className="h-8 w-auto" viewBox="0 0 110 30" fill="currentColor">
        <path d="M5 15 C10 10 15 10 20 15 C15 20 10 20 5 15" fill="#B89047"/>
        <circle cx="12.5" cy="15" r="3" fill="#FFFFFF"/>
        <text x="28" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">EMAAR</text>
      </svg>
    )
  },
  {
    name: "ALSTOM",
    customSvg: (
      <svg className="h-8 w-auto text-[#0055A5]" viewBox="0 0 100 30" fill="currentColor">
        <text x="5" y="20" fill="#0055A5" fontWeight="900" fontSize="15" fontFamily="var(--font-heading)" letterSpacing="0.5">ALSTOM</text>
      </svg>
    )
  },
  {
    name: "Mughal Steel",
    customSvg: (
      <svg className="h-8 w-auto text-[#D22027]" viewBox="0 0 140 30" fill="currentColor">
        <path d="M5 22 V6 L13 14 L21 6 V22" stroke="#D22027" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <text x="28" y="18" fill="#0F172A" fontWeight="900" fontSize="10" fontFamily="var(--font-heading)">MUGHAL STEEL</text>
      </svg>
    )
  },
  {
    name: "SINOPEC",
    customSvg: (
      <svg className="h-8 w-auto" viewBox="0 0 110 30" fill="currentColor">
        <circle cx="15" cy="15" r="9" fill="#EE1C25"/>
        <path d="M12 12 H18 V18 H12 Z" fill="#FFFFFF"/>
        <text x="28" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">SINOPEC</text>
      </svg>
    )
  },
  {
    name: "SAVOLA Group",
    customSvg: (
      <svg className="h-8 w-auto text-[#007A3E]" viewBox="0 0 110 30" fill="currentColor">
        <path d="M15 5 C22 10 22 20 15 25 C8 20 8 10 15 5 Z" fill="#007A3E"/>
        <circle cx="15" cy="15" r="3" fill="#FFFFFF"/>
        <text x="28" y="19" fill="#0F172A" fontWeight="900" fontSize="11" fontFamily="var(--font-heading)">SAVOLA</text>
      </svg>
    )
  },
];

function ClientLogo({ name, customSvg }) {
  return (
    <div className="inline-flex items-center justify-center gap-3 flex-shrink-0 px-6 py-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md hover:border-[#DC2626]/20 transition-all duration-300 group w-56 h-20">
      {customSvg}
    </div>
  );
}

/* ─── Main Home Page ─── */
const backgroundImages = [
  "/images/projects/p36.jpeg",
  "/images/projects/p45.jpeg",
  "/images/projects/p76.jpeg",
  "/images/projects/p87.jpeg"
];

export default function HomePage() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    setHeroLoaded(true);
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
        {/* Background rotating slideshow */}
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((src, idx) => (
            <div
              key={src}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-[1500ms] ease-in-out ${
                idx === bgIndex ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url(${src})` }}
            ></div>
          ))}
          {/* Dark overlay so text stays readable */}
          <div className="absolute inset-0" style={{background: "linear-gradient(to right, rgba(0,0,0,0.72) 40%, rgba(0,0,0,0.3) 100%)"}}></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className={`transition-all duration-1000 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full border border-[#DC2626]/20 bg-[#DC2626]/5">
                <span className="w-2 h-2 bg-[#DC2626] rounded-full animate-pulse"></span>
                <span className="text-[#DC2626] text-xs font-bold tracking-[0.25em] uppercase">PEC Registered · Since 2005</span>
              </div>

              <h1 className="font-[var(--font-heading)] font-black text-5xl md:text-7xl leading-[1.05] mb-6">
                <span className="text-white">Building</span>
                <br />
                <span className="text-white">Nations</span>
                <br />
                <span className="text-[#FF4444]">On Strong</span>
                <br />
                <span className="text-white">Footings.</span>
              </h1>

              <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
                ADAN Construction Services delivers world-class civil, mechanical &amp; industrial construction across Pakistan and Saudi Arabia — trusted by ARAMCO, SWCC, SEPCO-III &amp; more.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="group px-8 py-4 bg-[#DC2626] text-white font-bold rounded-lg relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:scale-105"
                >
                  <span className="relative z-10">View Our Projects</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border border-white/40 text-white font-bold rounded-lg hover:border-white hover:bg-white/10 transition-all duration-300"
                >
                  Get In Touch
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-4">
                {["Quality", "Commitment", "Safety"].map((t, i) => (
                  <div key={t} className="flex items-center gap-3">
                    {i > 0 && <span className="w-1 h-1 bg-[#DC2626] rounded-full"></span>}
                    <span className="text-white/60 text-sm font-medium">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — hero image card with overlaid stats */}
            <div className={`hidden lg:block relative transition-all duration-1000 delay-300 ${heroLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
              <div className="relative h-[500px]">
                {/* Main project photo card */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20">
                  <img
                    src="/images/projects/p45.jpeg"
                    alt="ADANCO Projects"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)"}}></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-white font-bold text-base">Zubaida Heights, Bahria Town</div>
                    <div className="text-white/60 text-xs mt-0.5">Complete Civil & MEP Turnkey · 2021-2024</div>
                  </div>
                </div>

                {/* Floating stat chips */}
                <div className="absolute -top-5 -left-8 bg-white rounded-2xl px-5 py-4 shadow-2xl flex items-center gap-3 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#DC2626]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                  </div>
                  <div>
                    <div className="text-[#DC2626] font-black text-2xl leading-none">20+</div>
                    <div className="text-slate-500 text-xs mt-0.5">Years Experience</div>
                  </div>
                </div>

                <div className="absolute -bottom-5 -right-8 bg-white rounded-2xl px-5 py-4 shadow-2xl flex items-center gap-3 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#DC2626]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <div className="text-[#DC2626] font-black text-2xl leading-none">30+</div>
                    <div className="text-slate-500 text-xs mt-0.5">KSA Projects</div>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-10 -translate-y-1/2 bg-white rounded-2xl px-5 py-4 shadow-2xl flex items-center gap-3 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#DC2626]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <div className="text-[#DC2626] font-black text-2xl leading-none">15+</div>
                    <div className="text-slate-500 text-xs mt-0.5">Major Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ══════ STATS ══════ */}
      <section className="py-20 bg-dark-2 border-y border-slate relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626]/3 via-transparent to-[#DC2626]/3"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
{[
              {
                end: 20, suffix: "+", label: "Years Experience",
                icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
              },
              {
                end: 30, suffix: "+", label: "KSA Projects",
                icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              },
              {
                end: 15, suffix: "+", label: "Major Clients",
                icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              },
              {
                end: 8, suffix: "+", label: "Pakistan Projects",
                icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              },
            ].map((s) => (
              <div key={s.label} className="text-center group">
                <div className="w-14 h-14 rounded-2xl bg-[#DC2626]/8 border border-[#DC2626]/15 flex items-center justify-center mx-auto mb-4 text-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white transition-all duration-300">{s.icon}</div>
                <div className="text-5xl md:text-6xl font-black text-text font-[var(--font-heading)] mb-2 group-hover:text-[#DC2626] transition-colors duration-300">
                  <Counter end={s.end} suffix={s.suffix} />
                </div>
                <div className="text-text-muted text-sm font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ ABOUT SNIPPET ══════ */}
      <section className="py-28 bg-dark relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-[0.02]"
          style={{backgroundImage: "radial-gradient(circle at 100% 50%, #DC2626 0%, transparent 60%)"}}>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#DC2626]"></span>
                <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Our Story</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-text font-[var(--font-heading)] mb-6 leading-tight">
                Two Decades of<br /><span className="text-gradient">Engineering</span> Excellence
              </h2>
              <p className="text-text-muted leading-relaxed mb-4">
                Founded in 2005 and registered with the Pakistan Engineering Council (PEC) in 2008 under C2 category, ADAN Construction Services has grown from a local contractor to a multinational engineering powerhouse.
              </p>
              <p className="text-text-muted leading-relaxed mb-8">
                Through a strategic Joint Venture with BDM Group, we operated across Saudi Arabia from 2009–2020, delivering complex industrial, civil, and mechanical projects for industry giants like Saudi Aramco, SWCC, and SEPCO-III. Since 2021, we&apos;ve re-established our presence in Pakistan with unmatched global experience.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-[#DC2626] font-semibold hover:gap-4 transition-all duration-300 group">
                Learn Our Story
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
{[
                {
                  year: "2005", text: "Company Founded",
                  icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                },
                {
                  year: "2008", text: "PEC Registration",
                  icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                },
                {
                  year: "2009", text: "KSA Operations Begin",
                  icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                },
                {
                  year: "2021", text: "Pakistan Re-Launch",
                  icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                },
              ].map((item) => (
                <div key={item.year} className="glass rounded-xl p-5 border border-[#DC2626]/10 hover:border-[#DC2626]/30 card-hover">
                  <div className="w-9 h-9 rounded-lg bg-[#DC2626]/10 flex items-center justify-center text-[#DC2626] mb-3">{item.icon}</div>
                  <div className="text-[#DC2626] font-black text-2xl font-[var(--font-heading)] mb-1">{item.year}</div>
                  <div className="text-text-muted text-sm">{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ SERVICES ══════ */}
      <section className="py-28 bg-dark-2 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle
            tag="What We Do"
            title="Our Core Services"
            subtitle="From heavy concrete structures to precision instrumentation — we deliver complete engineering solutions across all disciplines."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
                title: "Civil Construction",
                desc: "Residential, commercial & industrial structures. Overhead water tanks, multi-storey plazas, grey & finish works.",
                count: "8+ Pakistan Projects",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Mechanical Works",
                desc: "Piping fabrication, equipment installation, maintenance/shutdown services. Carbon steel, stainless steel, alloy piping.",
                count: "Certified Welders",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Electrical Works",
                desc: "HV/MV/LV cable installation, switchgear, panels, fire alarm & firefighting systems, generators & backup power.",
                count: "Complete Substations",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                ),
                title: "Instrumentation",
                desc: "Control systems, pneumatic piping, panel installation, commissioning & decommissioning for industrial plants.",
                count: "Full Plant Turnkey",
              },
            ].map((service, i) => (
              <div
                key={service.title}
                className="group glass rounded-2xl p-7 border border-[#DC2626]/10 hover:border-[#DC2626]/40 card-hover relative overflow-hidden"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#DC2626]/5 rounded-full blur-2xl group-hover:bg-[#DC2626]/10 transition-all duration-500"></div>
                <div className="w-14 h-14 bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-xl flex items-center justify-center text-[#DC2626] mb-5 group-hover:bg-[#DC2626] group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-text font-bold text-xl font-[var(--font-heading)] mb-3 group-hover:text-[#DC2626] transition-colors duration-300">{service.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{service.desc}</p>
                <div className="text-[#DC2626] text-xs font-semibold tracking-wide">{service.count}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center gap-2 px-8 py-4 border border-[#DC2626]/40 text-text font-bold rounded-lg hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] transition-all duration-300">
              View All Services
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════ FEATURED PROJECTS ══════ */}
      <section className="py-28 bg-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle
            tag="Our Work"
            title="Featured Projects"
            subtitle="From Overhead Water Tanks in Lahore to Power Plants in Rabigh — a proven track record of complex project delivery."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "Overhead Water Tanks",
                subtitle: "NLC · RUDA · Chaharbagh, Lahore",
                tag: "Civil",
                detail: "3 Nos, 150,000 Gallons each, 108 ft height",
                period: "2023–2025",
                flag: "🇵🇰",
                image: "/images/projects/p36.jpeg",
              },
              {
                title: "Zubaida Heights Plaza",
                subtitle: "BDM Group · Bahria Town Lahore",
                tag: "Civil + MEP",
                detail: "Basement + 7 Storeys, 40,000 Sft, Complete Turnkey",
                period: "2021–2024",
                flag: "🇵🇰",
                image: "/images/projects/p45.jpeg",
              },
              {
                title: "Air Separation Plant",
                subtitle: "Abdullah Hashim · Jazan, KSA",
                tag: "Industrial Turnkey",
                detail: "240 tons/day Oxygen, Civil + Mechanical + E&I",
                period: "2010",
                flag: "🇸🇦",
                image: "/images/projects/p75.jpeg",
              },
              {
                title: "SWCC Pipeline Rehab",
                subtitle: "SWCC/MIJAJCO · Jeddah, KSA",
                tag: "Pipeline",
                detail: "16\" dia, 38KM, 360 tons/hr, 55 bars",
                period: "2009–2014",
                flag: "🇸🇦",
                image: "/images/projects/p46.jpeg",
              },
              {
                title: "IPP Boiler Piping",
                subtitle: "SEPCO-III · Rabigh Power Plant, KSA",
                tag: "Mechanical",
                detail: "CS/SS/Alloy Steel, ~18,000 inch-dia welding",
                period: "2011–2012",
                flag: "🇸🇦",
                image: "/images/projects/p47.jpeg",
              },
              {
                title: "Lube Oil Refinery",
                subtitle: "BDM · Rabigh Industrial Area, KSA",
                tag: "Turnkey",
                detail: "72 tons/day, Complete Civil + Mechanical + E&I",
                period: "2009–2010",
                flag: "🇸🇦",
                image: "/images/projects/p48.jpeg",
              },
            ].map((p, i) => (
              <div key={p.title} className="group glass rounded-2xl overflow-hidden border border-[#DC2626]/10 hover:border-[#DC2626]/40 card-hover flex flex-col">
                {/* Photo header */}
                <div className="relative h-48 w-full overflow-hidden border-b border-slate/30 bg-slate-100">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-dark/90 backdrop-blur text-[#DC2626] text-xs font-bold rounded-full border border-[#DC2626]/20">{p.tag}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-dark/90 backdrop-blur rounded-full px-2 py-1 flex items-center gap-1.5 border border-slate/10">
                    <span className="text-sm">{p.flag}</span>
                    <span className="text-text-muted text-[10px] font-bold">{p.period}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-text font-bold text-lg font-[var(--font-heading)] mb-1 group-hover:text-[#DC2626] transition-colors duration-300">{p.title}</h3>
                  <p className="text-[#DC2626] text-sm font-medium mb-3">{p.subtitle}</p>
                  <p className="text-text-muted text-sm leading-relaxed flex-1">{p.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects" className="inline-flex items-center gap-2 px-8 py-4 bg-[#DC2626] text-white font-bold rounded-lg hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:scale-105 transition-all duration-300">
              Explore All Projects
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════ CLIENTS ══════ */}
      <section className="py-20 bg-dark border-y border-slate-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#DC2626]"></span>
              <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Trusted By</span>
              <span className="h-px w-8 bg-[#DC2626]"></span>
            </div>
            <h2 className="text-3xl font-black text-text font-[var(--font-heading)]">Our Valued Clients</h2>
          </div>
        </div>

        {/* Infinite scrolling marquee of logos */}
        <div className="relative w-full overflow-hidden flex whitespace-nowrap">
          <div className="flex gap-4 animate-marquee-left whitespace-nowrap flex-shrink-0">
            {clientLogos.map((c, i) => (
              <ClientLogo key={`${c.name}-footer-${i}`} {...c} />
            ))}
          </div>
          {/* Duplicate to make it loop seamlessly */}
          <div className="flex gap-4 animate-marquee-left whitespace-nowrap flex-shrink-0" aria-hidden="true">
            {clientLogos.map((c, i) => (
              <ClientLogo key={`${c.name}-footer-dup-${i}`} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════ CTA BANNER ══════ */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#DC2626]/5 via-transparent to-[#DC2626]/2"></div>
        <div className="absolute inset-0 opacity-[0.02]"
          style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "40px 40px"}}>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Start Your Project</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-text font-[var(--font-heading)] mb-6 leading-tight">
            Have a Project<br />in <span className="text-gradient">Mind?</span>
          </h2>
          <p className="text-text-muted text-xl mb-10 leading-relaxed">
            From initial consultation to project completion — our expert engineering team is ready to deliver beyond expectations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-[#DC2626] text-white font-bold text-lg rounded-lg hover:shadow-[0_0_40px_rgba(220,38,38,0.4)] hover:scale-105 transition-all duration-300 animate-pulse-red"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+923217802099"
              className="px-10 py-4 border border-[#DC2626]/20 text-text font-bold text-lg rounded-lg hover:bg-slate-50 hover:border-[#DC2626]/40 transition-all duration-300"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
