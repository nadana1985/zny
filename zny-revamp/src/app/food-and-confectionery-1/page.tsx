import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Cake, Leaf, Award, Shield, Calendar, Plane, Sparkles, Wheat, Apple, Cookie, Coffee, Gift, Crown, Heart, Flame } from "lucide-react";

const dietaryFilters = [
  { label: "Sugar-Free Sweets", icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
  { label: "Vegan Treats", icon: <Leaf className="w-4 h-4 text-green-400" /> },
  { label: "Organic & Gluten-Free", icon: <Wheat className="w-4 h-4 text-yellow-400" /> },
  { label: "Keto Snacks", icon: <Apple className="w-4 h-4 text-emerald-400" /> },
];

const regionalSpecialties = [
  { name: "Authentic Mysore Pak", price: "₹400", icon: <Crown className="w-5 h-5 text-amber-400" /> },
  { name: "Badam Katli", price: "₹600", icon: <Sparkles className="w-5 h-5 text-amber-400" /> },
  { name: "Motichoor Ladoo", price: "₹350", icon: <Cookie className="w-5 h-5 text-amber-400" /> },
  { name: "Dry Fruit Chikki", price: "₹300", icon: <Heart className="w-5 h-5 text-amber-400" /> },
  { name: "Artisanal Chocolates", price: "₹500", icon: <Gift className="w-5 h-5 text-amber-400" /> },
  { name: "Flavored Dry Fruits", price: "₹450", icon: <Flame className="w-5 h-5 text-amber-400" /> },
  { name: "Baked Millet Snacks", price: "₹250", icon: <Cookie className="w-5 h-5 text-amber-400" /> },
  { name: "Custom Tea Premixes", price: "₹300", icon: <Coffee className="w-5 h-5 text-amber-400" /> },
  { name: "Coffee Premixes", price: "₹350", icon: <Coffee className="w-5 h-5 text-amber-400" /> },
  { name: "Chocolate Paan", price: "₹200", icon: <Leaf className="w-5 h-5 text-amber-400" /> },
];

const foodBadges = [
  { icon: <Shield className="w-4 h-4" />, label: "FSSAI Certified" },
  { icon: <Calendar className="w-4 h-4" />, label: "90-Day Freshness" },
  { icon: <Plane className="w-4 h-4" />, label: "Pan-India Shipping" },
];

export const metadata: Metadata = {
  title: "Gourmet Sweets & Confectionery | Zen N Youniq",
  description:
    "Artisanal Mysore Pak, Badam Katli, Belgian chocolates, and custom tea premixes. FSSAI certified with 90-day freshness guarantee.",
  openGraph: {
    title: "Gourmet Corporate Gift Sweets | Zen N Youniq",
    description:
      "Irresistible gourmet foods and traditional Indian sweets for festive gifting.",
  },
};

export default function FoodConfectioneryPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-900/30 border border-amber-500/20 mb-6">
              <Cake className="w-4 h-4 text-amber-400" />
              <span className="text-xs text-amber-400 font-medium">Gourmet Collection</span>
            </div>
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Gourmet Delights &amp;{" "}
              <span className="text-gold-gradient">Artisanal Sweets</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-8">
              Irresistible gourmet foods and traditional Indian sweets packaged elegantly for festive gifting and corporate celebrations.
            </p>
            {/* 3D Render Showcase */}
            <div className="relative rounded-3xl overflow-hidden glass border border-amber-500/20 max-w-2xl mx-auto shadow-2xl">
              <img
                src="/images/gourmet_sweets_render_1785468167436.jpg"
                alt="Artisanal Sweets &amp; Gourmet Tin 3D Render"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between text-xs text-[var(--zny-silk)]">
                <span> Ornate Golden Tin with Badam Katli &amp; Belgian Chocolates</span>
                <span className="text-amber-400 font-semibold">Festive Gifting</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Dietary Filters */}
      <section className="py-8">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {dietaryFilters.map((f) => (
              <button key={f.label} className="flex items-center gap-2 px-4 py-2.5 glass rounded-full text-sm text-[var(--zny-text-muted)] hover:text-amber-400 hover:border-amber-500/30 transition-all duration-300">
                {f.icon}
                {f.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Food Safety Badges */}
      <section className="py-8">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {foodBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-sm text-[var(--zny-text-secondary)]">
                <span className="text-amber-400">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Gourmet Collection" subtitle="Artisanal treats for every celebration — Diwali, New Year, and beyond." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {regionalSpecialties.map((item) => (
              <div key={item.name} className="group glass rounded-2xl p-5 hover:border-amber-500/30 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:border-[var(--zny-gold)]/40 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="font-display text-sm text-[var(--zny-silk)] mb-1 group-hover:text-amber-400 transition-colors">{item.name}</h3>
                <span className="font-mono-data text-sm text-gold-gradient">{item.price}</span>
                <span className="text-xs text-[var(--zny-text-muted)] ml-1">onwards</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Gourmet Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
