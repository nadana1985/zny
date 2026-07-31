"use client";

import { useState } from "react";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Briefcase, Wallet, Key, ShoppingBag, PenTool, Smartphone, Check, Sparkles } from "lucide-react";

const materialSwatches = [
  {
    id: "leather",
    name: "Italian Genuine Leather",
    color: "bg-amber-800",
    border: "border-amber-600",
    desc: "Rich Tan & Espresso Brown",
    features: "Full-grain vegetable-tanned leather, natural patina over time, ideal for gold debossing.",
    sampleImage: "/images/products/zny_prod_3.jpg",
  },
  {
    id: "cork",
    name: "Sustainable Eco Cork",
    color: "bg-amber-600",
    border: "border-amber-400",
    desc: "Warm Sand Texture",
    features: "100% natural harvested oak cork bark, water-resistant, soft tactile feel with eco ESG rating.",
    sampleImage: "/images/products/zny_prod_5.png",
  },
  {
    id: "felt",
    name: "Vegan Microfiber Felt",
    color: "bg-slate-600",
    border: "border-slate-400",
    desc: "Slate Charcoal",
    features: "Heavyweight recycled PET felt, scratch-resistant protection for electronics & desk gear.",
    sampleImage: "/images/products/zny_prod_16.png",
  },
];

const accessories = [
  { icon: <Wallet className="w-6 h-6" />, name: "Executive Card Cases", desc: "Premium leather card holders with foil stamping", price: "₹450 onwards" },
  { icon: <Briefcase className="w-6 h-6" />, name: "Desk Organizer Mats", desc: "Valet trays and mouse pads with custom branding", price: "₹850 onwards" },
  { icon: <Key className="w-6 h-6" />, name: "Metal Keychains", desc: "Multi-tool clips, bottle openers, carabiners", price: "₹250 onwards" },
  { icon: <ShoppingBag className="w-6 h-6" />, name: "Travel Utility Pouches", desc: "Toiletry kits, cable organizers, passport holders", price: "₹650 onwards" },
  { icon: <PenTool className="w-6 h-6" />, name: "Premium Pen Stands", desc: "Wooden and metal desktop pen organizers", price: "₹550 onwards" },
  { icon: <Smartphone className="w-6 h-6" />, name: "Mobile Holders", desc: "Adjustable bamboo and aluminum phone stands", price: "₹350 onwards" },
];

const brandingOptions = [
  { name: "Blind Hot Foil Stamping", desc: "Subtle pressed impression without color for quiet luxury." },
  { name: "Metallic Gold/Silver Stamping", desc: "Luxurious metallic foil finish reflecting ambient light." },
  { name: "Debossed Monogramming", desc: "Deep-pressed custom initials or logos into full-grain hide." },
];

export default function AccessoriesPage() {
  const [selectedSwatch, setSelectedSwatch] = useState(0);

  const activeSwatch = materialSwatches[selectedSwatch];

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Refined Accessories for the{" "}
              <span className="text-gold-gradient">Modern Professional</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto">
              From executive desk organizers to travel pouches, tailored with your brand identity.
            </p>
          </div>
        </Container>
      </section>

      {/* Material Swatch Switcher */}
      <section className="py-12">
        <Container>
          <div className="glass rounded-3xl p-6 md:p-10 border border-[var(--zny-gold)]/20 shadow-2xl">
            <h3 className="font-display text-2xl text-[var(--zny-silk)] mb-2 text-center">
              Interactive Material Swatch Switcher
            </h3>
            <p className="text-xs text-[var(--zny-text-muted)] text-center mb-8">
              Click a material swatch below to preview tactile properties and custom finishing notes.
            </p>

            {/* Swatch Selector Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              {materialSwatches.map((swatch, i) => {
                const isActive = i === selectedSwatch;
                return (
                  <button
                    key={swatch.name}
                    onClick={() => setSelectedSwatch(i)}
                    className={`flex items-center gap-4 px-6 py-4 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? "border-[var(--zny-gold)] bg-[var(--zny-gold)]/10 shadow-lg shadow-[var(--zny-gold)]/10 scale-[1.02]"
                        : "border-white/10 glass hover:border-[var(--zny-gold)]/30 hover:bg-white/5"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full ${swatch.color} ring-2 ring-white/20 shadow-inner flex items-center justify-center`}>
                      {isActive && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <div className="text-left">
                      <div className={`text-sm font-semibold ${isActive ? "text-[var(--zny-gold)]" : "text-[var(--zny-silk)]"}`}>
                        {swatch.name}
                      </div>
                      <div className="text-xs text-[var(--zny-text-muted)]">{swatch.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Material Preview Banner */}
            <div className="glass-lavender rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 border border-white/10">
              <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-[var(--zny-gold)]/30 shadow-lg">
                <img
                  src={activeSwatch.sampleImage}
                  alt={activeSwatch.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-[var(--zny-gold)]" />
                  <span className="font-display text-lg text-gold-gradient">{activeSwatch.name}</span>
                </div>
                <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">
                  {activeSwatch.features}
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl glass border border-[var(--zny-gold)]/20 text-xs text-[var(--zny-gold)] font-medium shrink-0">
                Selected for Custom Order
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Accessory Collection" subtitle="Executive desk gear and travel essentials with bespoke leathercraft options." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessories.map((item) => (
              <div key={item.name} className="group glass rounded-2xl p-6 hover:border-[var(--zny-gold)]/30 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer flex flex-col justify-between">
                <div>
                  {/* Upgraded Glassmorphic Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center text-[var(--zny-gold)] mb-4 group-hover:scale-110 group-hover:border-[var(--zny-gold)]/50 group-hover:bg-[var(--zny-gold)]/20 transition-all duration-300 shadow-inner">
                    {item.icon}
                  </div>
                  <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2 group-hover:text-[var(--zny-gold)] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="font-mono-data text-xs text-gold-gradient">{item.price}</span>
                  <span className="text-xs text-[var(--zny-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 font-medium">
                    Configure <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Branding Options */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Custom Branding Techniques" subtitle="Choose from our premium personalization methods." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brandingOptions.map((opt) => (
              <div key={opt.name} className="glass-lavender rounded-2xl p-6 text-center">
                <h3 className="font-display text-lg text-gold-gradient mb-2">{opt.name}</h3>
                <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">{opt.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Accessories Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
