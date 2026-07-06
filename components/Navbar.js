"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Hero pages where the navbar sits over a dark image
  const isHeroPage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // When transparent (top of hero): white text. When scrolled: dark text on white bg.
  const textColor   = scrolled ? "text-[#0F172A]" : "text-white";
  const mutedColor  = scrolled ? "text-[#64748B]" : "text-white/75";
  const hoverColor  = scrolled ? "hover:text-[#0F172A]" : "hover:text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-md"
          : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-[#DC2626] rounded-full flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-shadow duration-300">
                <span className="text-white font-black text-lg font-[var(--font-heading)]">A</span>
              </div>
              <div className="absolute -inset-1 bg-[#DC2626]/15 rounded-full blur-sm group-hover:blur-md transition-all duration-300"></div>
            </div>
            <div>
              <div className={`font-black text-xl tracking-widest font-[var(--font-heading)] leading-none transition-colors duration-300 ${textColor}`}>
                ADAN
              </div>
              <div className={`text-[9px] tracking-[0.3em] uppercase font-medium leading-none mt-0.5 transition-colors duration-300 ${mutedColor}`}>
                Construction Services
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-300 rounded-lg group ${
                  pathname === link.href
                    ? "text-[#DC2626]"
                    : `${mutedColor} ${hoverColor}`
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#DC2626] rounded-full transition-all duration-300 ${
                    pathname === link.href ? "w-6" : "w-0 group-hover:w-6"
                  }`}
                ></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className="relative px-6 py-2.5 bg-[#DC2626] text-white text-sm font-semibold rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
            >
              <span className="relative z-10">Get a Quote</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""} ${scrolled ? "bg-[#0F172A]" : "bg-white"}`}></span>
            <span className={`w-6 h-0.5 transition-all duration-300 ${menuOpen ? "opacity-0" : ""} ${scrolled ? "bg-[#0F172A]" : "bg-white"}`}></span>
            <span className={`w-6 h-0.5 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""} ${scrolled ? "bg-[#0F172A]" : "bg-white"}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-slate-200 shadow-xl`}
      >
        <div className="px-6 py-6 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                pathname === link.href
                  ? "bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/20"
                  : "text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 bg-[#DC2626] text-white text-sm font-semibold rounded-lg text-center hover:bg-[#B91C1C] transition-colors duration-200"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}


