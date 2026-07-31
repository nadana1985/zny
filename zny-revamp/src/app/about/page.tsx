"use client";

import { useState, useCallback } from "react";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Award, Palette, Users, Heart, Factory, Globe, Sparkles, Trophy, TreePine, Mountain, Palmtree, Sun } from "lucide-react";

const pillars = [
  {
    icon: <Award className="w-6 h-6" />,
    title: "Premium Quality",
    front: "Meticulously selected high-standard products with zero defects guarantee.",
    back: "Every item passes our 7-point quality inspection. From material sourcing to final packaging, we maintain luxury-grade standards across all 500+ SKUs.",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Customization",
    front: "Laser engraving, foil stamping, custom ribbons, and branded packaging.",
    back: "Our in-house laser studio handles SVG/PNG logo uploads with real-time 3D preview. Choose from laser etch, metallic foil, UV color print, and embroidery.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Empowering Vendors",
    front: "Supporting local female artisans, potters, and eco-weavers across India.",
    back: "We partner with 200+ artisan groups in Mysore, Kashmir, Tamil Nadu, and Rajasthan. Each purchase directly supports traditional craftsmanship and fair wages.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Elevated Experience",
    front: "Unboxing joy engineered down to the scent, texture, and opening sequence.",
    back: "Our packaging architects design every box to build anticipation — from magnetic lid snaps to satin ribbon untying, each element is crafted for maximum emotional impact.",
  },
];

const craftHubs = [
  { city: "Mysore", craft: "Handmade Sandalwood Soaps & Wooden Trays", icon: <TreePine className="w-6 h-6 text-[var(--zny-gold)]" /> },
  { city: "Kashmir", craft: "Artisanal Dry Fruits & Organic Saffron", icon: <Mountain className="w-6 h-6 text-[var(--zny-gold)]" /> },
  { city: "Tamil Nadu", craft: "Eco Bamboo & Coconut Products", icon: <Palmtree className="w-6 h-6 text-[var(--zny-gold)]" /> },
  { city: "Rajasthan", craft: "Handblock Print Textiles & Leather Craft", icon: <Sun className="w-6 h-6 text-[var(--zny-gold)]" /> },
];

function FlipCard({ pillar }: { pillar: typeof pillars[number] }) {
  const [flipped, setFlipped] = useState(false);
  const handleKey = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  }, []);

  return (
    <div
      className="group"
      style={{ perspective: "800px" }}
      tabIndex={0}
      role="button"
      aria-label={`Flip card: ${pillar.title}`}
      aria-pressed={flipped}
      onKeyDown={handleKey}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className={`relative w-full h-[320px] transition-transform duration-700 [transform-style:preserve-3d] ${
          flipped
            ? "[transform:rotateY(180deg)]"
            : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 glass rounded-2xl p-6 flex flex-col [backface-visibility:hidden]">
          <div className="text-[var(--zny-gold)] mb-4">{pillar.icon}</div>
          <h3 className="font-display text-xl text-[var(--zny-silk)] mb-3">{pillar.title}</h3>
          <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed flex-1">{pillar.front}</p>
        </div>
        {/* Back */}
        <div className="absolute inset-0 glass-lavender rounded-2xl p-6 flex flex-col [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <h3 className="font-display text-lg text-[var(--zny-obsidian)] mb-3">{pillar.title}</h3>
          <p className="text-sm text-[var(--zny-obsidian)]/70 leading-relaxed">{pillar.back}</p>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="section-divider mb-8" />
            <blockquote className="font-serif-body text-2xl md:text-3xl lg:text-4xl text-[var(--zny-silk)] leading-relaxed mb-6 italic">
              &ldquo;Discover the perfect blend of thoughtfulness and elegance. Crafting memorable moments.&rdquo;
            </blockquote>
            <p className="text-gold-gradient font-display text-lg">— Zen N Youniq</p>
            <p className="text-[var(--zny-text-muted)] text-lg mt-6 max-w-xl mx-auto">
              Where bespoke luxury meets ethical craftsmanship.
            </p>
          </div>
        </Container>
      </section>

      {/* Brand Narrative */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-6 leading-tight">
                Our Story of{" "}
                <span className="text-gold-gradient">Craft & Passion</span>
              </h2>
              <div className="space-y-4 text-[var(--zny-text-muted)] leading-relaxed">
                <p>
                  Founded in Chennai, Zen N Youniq was born from a simple belief: corporate gifting should feel personal, luxurious, and meaningful. We bridge the gap between traditional Indian craftsmanship and modern corporate branding needs.
                </p>
                <p>
                  From hand-poured organic soaps by female artisans in Tamil Nadu to precision laser-engraved tech accessories — every product in our catalog tells a story of skill, dedication, and attention to detail.
                </p>
                <p>
                  Whether it&apos;s a 10,000-unit Diwali hamper for a Fortune 500 company or a bespoke 50-piece wedding curation, we bring the same obsessive commitment to quality and personalization.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center text-[var(--zny-gold)] mx-auto mb-3">
                  <Factory className="w-6 h-6" />
                </div>
                <div className="font-display text-2xl text-gold-gradient mb-1">200+</div>
                <div className="text-xs text-[var(--zny-text-muted)]">Artisan Partners</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center text-[var(--zny-gold)] mx-auto mb-3">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="font-display text-2xl text-gold-gradient mb-1">12</div>
                <div className="text-xs text-[var(--zny-text-muted)]">States Sourced</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center text-[var(--zny-gold)] mx-auto mb-3">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="font-display text-2xl text-gold-gradient mb-1">500+</div>
                <div className="text-xs text-[var(--zny-text-muted)]">Gift SKUs</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center text-[var(--zny-gold)] mx-auto mb-3">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="font-display text-2xl text-gold-gradient mb-1">98%</div>
                <div className="text-xs text-[var(--zny-text-muted)]">Client Retention</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Core Pillars */}
      <section className="py-20">
        <Container>
          <SectionHeading
            title="Our Four Pillars"
            subtitle="The foundation of every Zen N Youniq creation."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar) => (
              <FlipCard key={pillar.title} pillar={pillar} />
            ))}
          </div>
        </Container>
      </section>

      {/* Artisan Sourcing Map */}
      <section className="py-20">
        <Container>
          <SectionHeading
            title="Artisan Sourcing Network"
            subtitle="We partner with skilled artisans across India's richest craft traditions."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {craftHubs.map((hub) => (
              <div key={hub.city} className="group glass rounded-2xl p-6 text-center hover:border-[var(--zny-gold)]/30 hover:bg-white/[0.08] transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {hub.icon}
                </div>
                <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2 group-hover:text-[var(--zny-gold)] transition-colors">{hub.city}</h3>
                <p className="text-xs text-[var(--zny-text-muted)] leading-relaxed">{hub.craft}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20">
        <Container>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[var(--zny-violet)] to-[var(--zny-indigo)] border border-white/5 p-12 md:p-16 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-4">
              Ready to Elevate Your Corporate Gifting?
            </h2>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-8">
              Let our team craft a bespoke gifting experience tailored to your brand.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/contact" className="px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300 flex items-center gap-2">
                Book a Consultation
              </a>
              <a href="/our-curations" className="px-8 py-4 glass text-[var(--zny-silk)] font-semibold rounded-full hover:border-[var(--zny-gold)]/30 transition-all duration-300 flex items-center gap-2">
                Explore Curations <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
