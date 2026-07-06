"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission (replace with your actual API endpoint)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)", backgroundSize: "80px 80px"}}>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#DC2626]"></span>
            <span className="text-[#DC2626] text-xs font-bold tracking-[0.3em] uppercase">Get In Touch</span>
            <span className="h-px w-8 bg-[#DC2626]"></span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-text font-[var(--font-heading)] mb-6">
            Let&apos;s Build<br /><span className="text-gradient">Together</span>
          </h1>
          <p className="text-text-muted text-xl leading-relaxed">
            Have a project in mind? Get a free consultation from our expert engineering team today.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-20 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Left info panel */}
            <div className="lg:col-span-2 space-y-8">
              {/* Lahore Office */}
              <div className="glass rounded-2xl p-8 border border-[#DC2626]/15">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#DC2626]/10 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🇵🇰</span>
                  </div>
                  <div>
                    <div className="text-text font-bold">Lahore Office</div>
                    <div className="text-[#DC2626] text-xs">Pakistan</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-[#64748B] text-xs uppercase tracking-widest mb-1">Address</div>
                    <div className="text-text-muted text-sm leading-relaxed">Office #201, Zubaida Heights,<br />118-121 Nishtar Commercial,<br />Bahria Town Lahore</div>
                  </div>
                  <div>
                    <div className="text-[#64748B] text-xs uppercase tracking-widest mb-1">Phone</div>
                    <a href="tel:+923217802099" className="text-text hover:text-[#DC2626] transition-colors text-sm">+92 321 7802099</a>
                    <br />
                    <a href="tel:+923334488269" className="text-text hover:text-[#DC2626] transition-colors text-sm">+92 333 4488269 (WhatsApp)</a>
                  </div>
                  <div>
                    <div className="text-[#64748B] text-xs uppercase tracking-widest mb-1">Email</div>
                    <a href="mailto:info@adanco.pk" className="text-text hover:text-[#DC2626] transition-colors text-sm">info@adanco.pk</a>
                    <br />
                    <a href="mailto:shabirahmad@gmail.com" className="text-text hover:text-[#DC2626] transition-colors text-sm">shabirahmad@gmail.com</a>
                  </div>
                  <div>
                    <div className="text-[#64748B] text-xs uppercase tracking-widest mb-1">Website</div>
                    <a href="https://www.adanco.pk" target="_blank" rel="noreferrer" className="text-text hover:text-[#DC2626] transition-colors text-sm">www.adanco.pk</a>
                  </div>
                </div>
              </div>

              {/* KSA Office */}
              <div className="glass rounded-2xl p-8 border border-[#DC2626]/15">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#DC2626]/10 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🇸🇦</span>
                  </div>
                  <div>
                    <div className="text-text font-bold">Jeddah Office</div>
                    <div className="text-[#DC2626] text-xs">Kingdom of Saudi Arabia</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-[#64748B] text-xs uppercase tracking-widest mb-1">Address</div>
                    <div className="text-text-muted text-sm leading-relaxed">Madina Road,<br />Jeddah, KSA</div>
                  </div>
                  <div>
                    <div className="text-[#64748B] text-xs uppercase tracking-widest mb-1">Phone</div>
                    <a href="tel:+966504699467" className="text-text hover:text-[#DC2626] transition-colors text-sm">+966 504699467</a>
                    <br />
                    <a href="tel:+966594107490" className="text-text hover:text-[#DC2626] transition-colors text-sm">+966 594107490</a>
                  </div>
                </div>
              </div>

              {/* Tagline card */}
              <div className="glass-dark rounded-2xl p-6 border border-[#DC2626]/20 text-center">
                <div className="text-[#DC2626] font-black text-lg font-[var(--font-heading)] mb-2">&ldquo;Solution Through Professionalism&rdquo;</div>
                <div className="text-[#64748B] text-sm">Quality · Commitment · Safety</div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <div className="glass rounded-2xl p-10 border border-[#DC2626]/15">
                <h2 className="text-3xl font-black text-text font-[var(--font-heading)] mb-2">Send Us a Message</h2>
                <p className="text-[#64748B] text-sm mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>

                {status === "sent" ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-green-500/10 border-2 border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-text font-black text-2xl font-[var(--font-heading)] mb-2">Message Sent!</h3>
                    <p className="text-text-muted">Thank you for contacting us. We&apos;ll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-[#64748B] text-xs uppercase tracking-widest mb-2 block" htmlFor="name">Full Name *</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full bg-dark border border-slate text-text placeholder-text-muted/65 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#DC2626] transition-colors duration-200"
                        />
                      </div>
                      <div>
                        <label className="text-[#64748B] text-xs uppercase tracking-widest mb-2 block" htmlFor="email">Email Address *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full bg-dark border border-slate text-text placeholder-text-muted/65 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#DC2626] transition-colors duration-200"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-[#64748B] text-xs uppercase tracking-widest mb-2 block" htmlFor="phone">Phone Number</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+92 321 xxxxxxx"
                          className="w-full bg-dark border border-slate text-text placeholder-text-muted/65 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#DC2626] transition-colors duration-200"
                        />
                      </div>
                      <div>
                        <label className="text-[#64748B] text-xs uppercase tracking-widest mb-2 block" htmlFor="service">Service Required</label>
                        <select
                          id="service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full bg-dark border border-slate text-text rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#DC2626] transition-colors duration-200"
                        >
                          <option value="">Select a service</option>
                          <option>Civil Construction</option>
                          <option>Mechanical Works</option>
                          <option>Electrical Works</option>
                          <option>Instrumentation</option>
                          <option>Industrial / Turnkey Project</option>
                          <option>Pipeline Works</option>
                          <option>Maintenance / Shutdown</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[#64748B] text-xs uppercase tracking-widest mb-2 block" htmlFor="message">Project Details *</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your project, location, timeline and any other relevant details..."
                        className="w-full bg-dark border border-slate text-text placeholder-text-muted/65 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#DC2626] transition-colors duration-200 resize-none"
                      />
                    </div>

                    <button
                      id="submit-btn"
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full py-4 bg-[#DC2626] text-white font-bold text-lg rounded-xl hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:bg-[#B91C1C] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      {status === "sending" ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
