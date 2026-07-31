"use client";

import { useState, useEffect } from "react";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { ArrowRight, Phone, Mail, MapPin, MessageSquare, FileText, Upload, Check, ChevronRight, Building2, Rocket, PartyPopper, Handshake, Sparkles } from "lucide-react";

const purposes = [
  { icon: <Building2 className="w-5 h-5 text-[var(--zny-gold)]" />, label: "Corporate Milestone / Summit" },
  { icon: <Rocket className="w-5 h-5 text-[var(--zny-gold)]" />, label: "Employee Onboarding Kit" },
  { icon: <PartyPopper className="w-5 h-5 text-[var(--zny-gold)]" />, label: "Festive Celebration (Diwali / New Year)" },
  { icon: <Handshake className="w-5 h-5 text-[var(--zny-gold)]" />, label: "Client Appreciation Gift" },
  { icon: <Sparkles className="w-5 h-5 text-[var(--zny-gold)]" />, label: "Personal / Wedding Curation" },
];

const categories = ["Tech", "Eco-Friendly", "Gourmet", "Apparel", "Wellness", "Accessories", "Packaging", "Lifestyle"];

export default function ContactPage() {
  const [selectedPurpose, setSelectedPurpose] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("purpose") === "wedding") {
        setSelectedPurpose(4);
      }
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Let&apos;s Bring Your{" "}
              <span className="text-gold-gradient">Bespoke Vision to Life</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg">
              Instant custom proposals in under 60 seconds.
            </p>
          </div>
        </Container>
      </section>

      {/* 4-Step RFQ Wizard */}
      <section className="py-16">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Progress Bar */}
            <div className="flex items-center justify-between mb-12">
              {["Purpose", "Budget", "Categories", "Contact"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i === 0 ? "bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)]" : "glass text-[var(--zny-text-muted)]"}`}>
                    {i + 1}
                  </div>
                  <span className="text-sm font-medium text-[var(--zny-silk)] hidden sm:inline">{step}</span>
                </div>
              ))}
            </div>

            {/* Step 1: Purpose */}
            <div className="glass rounded-3xl p-8 md:p-10 mb-8 border border-[var(--zny-gold)]/20 shadow-xl">
              <h2 className="font-display text-2xl text-[var(--zny-silk)] mb-2">Step 1: Select Gifting Purpose</h2>
              <p className="text-sm text-[var(--zny-text-muted)] mb-6">Choose the occasion for your gifting order.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {purposes.map((p, i) => {
                  const isActive = i === selectedPurpose;
                  return (
                    <button
                      key={p.label}
                      onClick={() => setSelectedPurpose(i)}
                      className={`group flex items-center gap-3 px-5 py-4 rounded-xl border text-left transition-all duration-300 ${
                        isActive
                          ? "border-[var(--zny-gold)] bg-[var(--zny-gold)]/10 shadow-lg shadow-[var(--zny-gold)]/10"
                          : "border-white/10 glass hover:border-[var(--zny-gold)]/30 hover:bg-white/5"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        {p.icon}
                      </div>
                      <span className={`text-sm font-medium ${isActive ? "text-[var(--zny-gold)]" : "text-[var(--zny-silk)]"}`}>{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Quantity & Budget */}
            <div className="glass rounded-3xl p-8 md:p-10 mb-8">
              <h2 className="font-display text-2xl text-[var(--zny-silk)] mb-2">Step 2: Quantity &amp; Budget</h2>
              <p className="text-sm text-[var(--zny-text-muted)] mb-6">Set your order volume and target price per box.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-[var(--zny-text-secondary)] mb-3 block">Quantity</label>
                  <input type="range" min="50" max="5000" defaultValue="200" className="w-full accent-[var(--zny-gold)]" />
                  <div className="flex justify-between text-xs text-[var(--zny-text-muted)] mt-1">
                    <span>50 units</span>
                    <span className="font-mono-data text-[var(--zny-gold)]">200 units</span>
                    <span>5,000+</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-[var(--zny-text-secondary)] mb-3 block">Budget per Box (₹)</label>
                  <input type="range" min="500" max="10000" defaultValue="2000" className="w-full accent-[var(--zny-gold)]" />
                  <div className="flex justify-between text-xs text-[var(--zny-text-muted)] mt-1">
                    <span>₹500</span>
                    <span className="font-mono-data text-[var(--zny-gold)]">₹2,000</span>
                    <span>₹10,000+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Categories & Brand Upload */}
            <div className="glass rounded-3xl p-8 md:p-10 mb-8">
              <h2 className="font-display text-2xl text-[var(--zny-silk)] mb-2">Step 3: Categories &amp; Brand Assets</h2>
              <p className="text-sm text-[var(--zny-text-muted)] mb-6">Select gift categories and upload your logo.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((cat, i) => (
                  <button key={cat} className={`px-4 py-2 rounded-full text-sm border transition-all duration-300 ${i === 0 || i === 2 ? "border-[var(--zny-gold)]/40 bg-[var(--zny-gold)]/10 text-[var(--zny-gold)]" : "border-white/10 text-[var(--zny-text-muted)] hover:border-[var(--zny-gold)]/20"}`}>
                    {cat}
                  </button>
                ))}
              </div>
              <label className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-[var(--zny-gold)]/30 transition-colors">
                <Upload className="w-5 h-5 text-[var(--zny-text-muted)]" />
                <span className="text-sm text-[var(--zny-text-muted)]">Drag &amp; drop logo / brand deck (SVG, PNG, PDF)</span>
                <input type="file" className="hidden" accept=".svg,.png,.pdf" />
              </label>
            </div>

            {/* Step 4: Contact Info */}
            <div className="glass rounded-3xl p-8 md:p-10">
              <h2 className="font-display text-2xl text-[var(--zny-silk)] mb-2">Step 4: Contact Info &amp; Export</h2>
              <p className="text-sm text-[var(--zny-text-muted)] mb-6">Submit your inquiry and receive an instant PDF proposal.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input type="text" placeholder="First Name" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-[var(--zny-silk)] placeholder-[var(--zny-text-muted)] focus:border-[var(--zny-gold)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--zny-gold)]/20 transition-all" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-[var(--zny-silk)] placeholder-[var(--zny-text-muted)] focus:border-[var(--zny-gold)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--zny-gold)]/20 transition-all" />
                <input type="tel" placeholder="Phone / WhatsApp" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-[var(--zny-silk)] placeholder-[var(--zny-text-muted)] focus:border-[var(--zny-gold)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--zny-gold)]/20 transition-all" />
                <input type="text" placeholder="Company Name" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-[var(--zny-silk)] placeholder-[var(--zny-text-muted)] focus:border-[var(--zny-gold)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--zny-gold)]/20 transition-all" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-xl hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
                  <FileText className="w-5 h-5" />
                  Submit &amp; Export PDF Proposal
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-green-600/20 border border-green-500/30 text-green-400 font-semibold rounded-xl hover:bg-green-600/30 transition-all duration-300">
                  <MessageSquare className="w-5 h-5" />
                  Instant WhatsApp Chat
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-6 text-center">
              <Phone className="w-6 h-6 text-[var(--zny-gold)] mx-auto mb-3" />
              <h3 className="font-display text-base text-[var(--zny-silk)] mb-1">Phone / WhatsApp</h3>
              <a href="tel:+919600044499" className="text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] transition-colors">+91-9600044499</a>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <Mail className="w-6 h-6 text-[var(--zny-gold)] mx-auto mb-3" />
              <h3 className="font-display text-base text-[var(--zny-silk)] mb-1">Email</h3>
              <a href="mailto:info@zny.co.in" className="text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] transition-colors">info@zny.co.in</a>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <MapPin className="w-6 h-6 text-[var(--zny-gold)] mx-auto mb-3" />
              <h3 className="font-display text-base text-[var(--zny-silk)] mb-1">Office</h3>
              <p className="text-sm text-[var(--zny-text-muted)]">No. 114 Poonamallee High Road,<br />Chennai - 600084</p>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
