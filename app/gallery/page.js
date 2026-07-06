"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const galleryPhotos = [
  { id: 1, src: "/images/projects/p34.jpeg", title: "Overhead Water Tanks Construction", client: "NLC / RUDA", loc: "RUDA Chaharbagh, Lahore", cat: "Civil", page: 34 },
  { id: 2, src: "/images/projects/p35.jpeg", title: "Overhead Water Tanks Reinforcement", client: "NLC / RUDA", loc: "RUDA Chaharbagh, Lahore", cat: "Civil", page: 35 },
  { id: 3, src: "/images/projects/p36.jpeg", title: "Zubaida Heights Plaza Structural Slab", client: "BDM Group", loc: "Bahria Town Lahore", cat: "Civil", page: 36 },
  { id: 4, src: "/images/projects/p37.jpeg", title: "Zubaida Heights Raft Pouring", client: "BDM Group", loc: "Bahria Town Lahore", cat: "Civil", page: 37 },
  { id: 5, src: "/images/projects/p38.jpeg", title: "Nishtar Plaza 117 Shuttering Works", client: "ASG Group", loc: "Bahria Town Lahore", cat: "Civil", page: 38 },
  { id: 6, src: "/images/projects/p39.jpeg", title: "DHA Phase 7 Turnkey Double Storey", client: "Asif Malik", loc: "DHA Lahore", cat: "Civil", page: 39 },
  { id: 7, src: "/images/projects/p40.jpeg", title: "House 527 Johar Block Finishes", client: "BDM Group", loc: "Bahria Town Lahore", cat: "Civil", page: 40 },
  { id: 8, src: "/images/projects/p41.jpeg", title: "House 243 Column Reinforcement", client: "Eng. Afzal Butt", loc: "Bahria Town Lahore", cat: "Civil", page: 41 },
  { id: 9, src: "/images/projects/p42.jpeg", title: "House 180/1 Ghazi Block Structure", client: "Mian Ahmad Virk", loc: "Bahria Town Lahore", cat: "Civil", page: 42 },
  { id: 10, src: "/images/projects/p43.jpeg", title: "House 1330 Nishtar Block Excavation", client: "Basit Habib", loc: "Bahria Town Lahore", cat: "Civil", page: 43 },
  { id: 11, src: "/images/projects/p45.jpeg", title: "ADANCO Lahore Head Office Lobby", client: "ADANCO", loc: "Bahria Town Lahore", cat: "Civil", page: 45 },
  { id: 12, src: "/images/projects/p46.jpeg", title: "SWCC Fuel Oil Pipeline Excavation & Repair", client: "SWCC", loc: "Jeddah, KSA", cat: "Pipeline", page: 46 },
  { id: 13, src: "/images/projects/p47.jpeg", title: "SWCC 16\" Pipe Welding & Purging", client: "SWCC", loc: "Jeddah, KSA", cat: "Pipeline", page: 47 },
  { id: 14, src: "/images/projects/p48.jpeg", title: "SWCC Surge Reservoir Concrete Works", client: "SWCC", loc: "Jeddah, KSA", cat: "Civil", page: 48 },
  { id: 15, src: "/images/projects/p50.jpeg", title: "KSA Industrial Base Foundation Survey", client: "Bashir Dost BDM", loc: "Rabigh Industrial Area, KSA", cat: "Civil", page: 50 },
  { id: 16, src: "/images/projects/p52.jpeg", title: "SAVOLA Sugar Refinery Steel Structures", client: "SAVOLA Group", loc: "Jeddah, KSA", cat: "Industrial", page: 52 },
  { id: 17, src: "/images/projects/p53.jpeg", title: "SAVOLA Refinery Concrete Casting & Roads", client: "SAVOLA Group", loc: "Jeddah, KSA", cat: "Civil", page: 53 },
  { id: 18, src: "/images/projects/p76.jpeg", title: "Highway Bridge Support Piles & RCC", client: "Ministry of Transport", loc: "Makkah-Madina Road, KSA", cat: "Civil", page: 76 },
  { id: 19, src: "/images/projects/p77.jpeg", title: "Residential Villa Sector Infrastructure", client: "BDM JV", loc: "Jeddah, KSA", cat: "Civil", page: 77 },
  { id: 20, src: "/images/projects/p78.jpeg", title: "Industrial Plant Foundation & Dike Walls", client: "Petro Rabigh", loc: "Rabigh Industrial City, KSA", cat: "Industrial", page: 78 },
  { id: 21, src: "/images/projects/p79.jpeg", title: "Custom Structural Pipe Fabrication", client: "LUBEREF", loc: "Jeddah, KSA", cat: "Mechanical", page: 79 },
  { id: 22, src: "/images/projects/p80.jpeg", title: "Refinery Column Maintenance & Shutdown", client: "SADAF", loc: "Jubail, KSA", cat: "Mechanical", page: 80 },
  { id: 23, src: "/images/projects/p81.jpeg", title: "Air Separation Oxygen Plant Piping", client: "Abdullah Hashim", loc: "Jazan, KSA", cat: "Mechanical", page: 81 },
  { id: 24, src: "/images/projects/p82.jpeg", title: "ASU Plant Cold Box & Column Erection", client: "Abdullah Hashim", loc: "Jazan, KSA", cat: "Industrial", page: 82 },
  { id: 25, src: "/images/projects/p83.jpeg", title: "Rabigh Boiler High-Temp Piping Fabrication", client: "SEPCO-III", loc: "Rabigh, KSA", cat: "Mechanical", page: 83 },
  { id: 26, src: "/images/projects/p84.jpeg", title: "Used Lube Oil Refinery Fractionation Unit", client: "BDM Group", loc: "Rabigh, KSA", cat: "Industrial", page: 84 },
  { id: 27, src: "/images/projects/p85.jpeg", title: "Yanbu Cement Power Plant Extension", client: "MAN Diesel", loc: "Yanbu, KSA", cat: "Industrial", page: 85 },
  { id: 28, src: "/images/projects/p86.jpeg", title: "Edible Oil Factory Utility Piping Loop", client: "AFIA International", loc: "Jeddah, KSA", cat: "Mechanical", page: 86 },
  { id: 29, src: "/images/projects/p87.jpeg", title: "KAEC Reverse Osmosis Plant Vault Construction", client: "Seven Seas Water", loc: "KAEC, KSA", cat: "Electrical", page: 87 },
  { id: 30, src: "/images/projects/p88.jpeg", title: "Power Cable Tray Routing & Grounding", client: "SEC", loc: "Yanbu Power Plant, KSA", cat: "Electrical", page: 88 },
  { id: 31, src: "/images/projects/p89.jpeg", title: "IFI Shortening Boiler Piping Installation", client: "IFI Margarine", loc: "Jeddah, KSA", cat: "Mechanical", page: 89 },
  { id: 32, src: "/images/projects/p90.jpeg", title: "Refinery Control Panel and E&I Panels", client: "Petro Rabigh", loc: "Rabigh, KSA", cat: "Electrical", page: 90 },
];

const filters = ["All", "Civil", "Mechanical", "Pipeline", "Industrial", "Electrical"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeFilter === "All"
    ? galleryPhotos
    : galleryPhotos.filter(p => p.cat === activeFilter);

  // Keyboard controls for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filtered]);

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* ── Banner ── */}
      <section className="relative pt-36 pb-20 bg-dark-2 overflow-hidden border-b border-slate">
        <div className="absolute inset-0 opacity-[0.015]"
          style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "60px 60px"}}>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Visual Portfolio</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-text font-[var(--font-heading)] leading-tight mb-6">
            Project Photographs
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Actual on-site construction photos extracted directly from the ADANCO corporate profile documents, detailing civil execution, piping loops, and heavy machinery erection.
          </p>
        </div>
      </section>

      {/* ── Gallery Body ── */}
      <section className="py-20 bg-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => {
                  setActiveFilter(f);
                  setLightboxIndex(null);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeFilter === f
                    ? "bg-[#DC2626] text-white shadow-lg shadow-red-900/30"
                    : "glass border border-slate/80 text-text-muted hover:border-[#DC2626]/40 hover:text-text"
                }`}
              >
                {f}
                <span className="ml-1.5 text-xs opacity-60">
                  ({f === "All" ? galleryPhotos.length : galleryPhotos.filter(p => p.cat === f).length})
                </span>
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((photo, idx) => (
              <div
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative glass rounded-2xl overflow-hidden border border-[#DC2626]/10 hover:border-[#DC2626]/40 card-hover cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate/30">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/40 transition-colors duration-300"></div>
                  
                  {/* Category tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-dark/95 backdrop-blur text-xs font-bold text-[#DC2626] rounded-full border border-[#DC2626]/15">
                    {photo.cat}
                  </span>
                  
                  {/* Page marker */}
                  <span className="absolute top-4 right-4 px-2 py-0.5 bg-dark/95 backdrop-blur text-[10px] font-bold text-text-muted rounded border border-slate/20">
                    Doc P. {photo.page}
                  </span>
                </div>
                
                <div className="p-5">
                  <h3 className="text-text font-bold text-sm line-clamp-1 group-hover:text-[#DC2626] transition-colors">
                    {photo.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2 text-xs text-text-muted">
                    <span>{photo.client}</span>
                    <span className="font-semibold text-slate-400">{photo.loc.split(',')[0]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lightbox Overlay Modal ── */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-dark-2/98 backdrop-blur-md flex flex-col justify-between p-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between text-text max-w-7xl mx-auto w-full border-b border-slate/30 pb-4">
            <div>
              <span className="text-xs font-bold text-[#DC2626] tracking-widest uppercase">
                {filtered[lightboxIndex].cat} Project Photograph
              </span>
              <h2 className="text-lg md:text-xl font-black font-[var(--font-heading)] text-text mt-0.5">
                {filtered[lightboxIndex].title}
              </h2>
            </div>
            <button
              onClick={() => setLightboxIndex(null)}
              className="w-10 h-10 bg-slate/10 hover:bg-[#DC2626] hover:text-white rounded-full flex items-center justify-center transition-colors text-text"
              aria-label="Close lightbox"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Central Image Slider */}
          <div className="relative flex-1 flex items-center justify-center max-w-5xl mx-auto w-full my-8">
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-0 md:-left-16 w-12 h-12 bg-slate/10 hover:bg-[#DC2626] hover:text-white rounded-full flex items-center justify-center transition-all text-text z-10"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Main Picture Frame */}
            <div className="relative max-h-[60vh] max-w-full rounded-2xl overflow-hidden border border-slate/40 shadow-2xl flex items-center justify-center bg-dark">
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].title}
                className="max-h-[60vh] object-contain"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-0 md:-right-16 w-12 h-12 bg-slate/10 hover:bg-[#DC2626] hover:text-white rounded-full flex items-center justify-center transition-all text-text z-10"
              aria-label="Next image"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom Details Footer */}
          <div className="max-w-7xl mx-auto w-full border-t border-slate/30 pt-4 flex flex-col md:flex-row items-center justify-between text-sm text-text-muted gap-4">
            <div className="flex items-center gap-6">
              <div>
                <span className="text-xs uppercase text-[#64748B] block font-semibold">Client</span>
                <span className="font-bold text-text">{filtered[lightboxIndex].client}</span>
              </div>
              <div className="h-8 w-px bg-slate/40"></div>
              <div>
                <span className="text-xs uppercase text-[#64748B] block font-semibold">Location</span>
                <span className="font-bold text-text">{filtered[lightboxIndex].loc}</span>
              </div>
              <div className="h-8 w-px bg-slate/40"></div>
              <div>
                <span className="text-xs uppercase text-[#64748B] block font-semibold">Profile Reference</span>
                <span className="font-bold text-text">Page {filtered[lightboxIndex].page} / 98</span>
              </div>
            </div>
            <div className="font-bold">
              Image <span className="text-[#DC2626] font-extrabold">{lightboxIndex + 1}</span> of {filtered.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
