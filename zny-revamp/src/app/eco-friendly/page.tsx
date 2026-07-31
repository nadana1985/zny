import type { Metadata } from "next";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { Leaf, TreePine, Droplets, Recycle, ArrowRight, Award, Download, Volume2, BatteryCharging, BookOpen, Wine, Sparkles, ShoppingBag, PenTool, Sprout, ShieldCheck, Scissors, Dices, Pencil } from "lucide-react";

const ecoProducts = [
  { name: "Bamboo Beats Speaker", desc: "Pure bamboo enclosure with touch controls", price: "₹1,200", icon: <Volume2 className="w-5 h-5" /> },
  { name: "Cork Power Pad", desc: "Wireless charger from natural harvested cork", price: "₹900", icon: <BatteryCharging className="w-5 h-5" /> },
  { name: "Seed Paper Notebook", desc: "Biodegradable paper with wildflower seeds", price: "₹350", icon: <BookOpen className="w-5 h-5" /> },
  { name: "Insulated Bamboo Bottle", desc: "Double-wall stainless steel with bamboo lid", price: "₹800", icon: <Wine className="w-5 h-5" /> },
  { name: "Neem Wood Comb", desc: "Handcrafted from natural neem wood", price: "₹150", icon: <Sparkles className="w-5 h-5" /> },
  { name: "Organic Cotton Tote", desc: "Certified organic cotton, screen-printed", price: "₹250", icon: <ShoppingBag className="w-5 h-5" /> },
  { name: "Eco Bamboo Pen", desc: "Refillable bamboo ballpoint pen", price: "₹80", icon: <PenTool className="w-5 h-5" /> },
  { name: "Cocopeat Coins", desc: "Biodegradable seed starter coins", price: "₹120", icon: <Sprout className="w-5 h-5" /> },
  { name: "Natural Loofah", desc: "100% natural dried loofah for skincare", price: "₹100", icon: <ShieldCheck className="w-5 h-5" /> },
  { name: "Bamboo Razor", desc: "Sustainable bamboo handle safety razor", price: "₹300", icon: <Scissors className="w-5 h-5" /> },
  { name: "Eco Playing Cards", desc: "Recycled paper with soy-based ink", price: "₹200", icon: <Dices className="w-5 h-5" /> },
  { name: "Triangular Colour Pencils", desc: "Eco-friendly triangular grip pencils", price: "₹150", icon: <Pencil className="w-5 h-5" /> },
];

const impactStats = [
  { icon: <Recycle className="w-5 h-5" />, value: "240kg", label: "Plastic Waste Eliminated per 100 Hampers" },
  { icon: <TreePine className="w-5 h-5" />, value: "100", label: "Native Trees Planted per 100 Hampers" },
  { icon: <Droplets className="w-5 h-5" />, value: "15K+", label: "Liters of Water Saved Annually" },
  { icon: <Leaf className="w-5 h-5" />, value: "100%", label: "Plastic-Free Packaging Options" },
];

export const metadata: Metadata = {
  title: "Eco-Friendly Corporate Gifts | Zen N Youniq",
  description:
    "Sustainable bamboo, cork, and organic cotton gifts with ESG impact certificates. Every 100 eco-hampers eliminates ~240kg plastic waste.",
  openGraph: {
    title: "Eco-Friendly Corporate Gifting | Zen N Youniq",
    description:
      "ESG-certified sustainable gifts. Bamboo speakers, cork chargers, seed paper notebooks, and more.",
  },
};

export default function EcoFriendlyPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--zny-emerald)]/30 border border-[var(--zny-emerald)]/40 mb-6">
              <Leaf className="w-4 h-4 text-green-400" />
              <span className="text-xs text-green-400 font-medium">Sustainable Gifting</span>
            </div>
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Gifts That Care for Your Team{" "}
              <span className="text-gold-gradient">and the Planet</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-8">
              Every 100 Eco-Hampers eliminates ~240kg single-use plastic waste &amp; plants 100 native trees.
            </p>
            {/* 3D Render Showcase */}
            <div className="relative rounded-3xl overflow-hidden glass border border-green-500/20 max-w-2xl mx-auto shadow-2xl">
              <img
                src="/images/eco_bamboo_kit_render_1785468117078.jpg"
                alt="Eco-Friendly Sustainable Bamboo Kit 3D Render"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between text-xs text-[var(--zny-silk)]">
                <span> Sustainable Bamboo &amp; Cork Executive Set</span>
                <span className="text-green-400 font-semibold">ESG Certified</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Impact Counter */}
      <section className="py-12">
        <Container>
          <div className="glass rounded-2xl p-6 md:p-8 border border-green-500/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {impactStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-green-400 flex justify-center mb-2">{stat.icon}</div>
                  <div className="font-display text-2xl md:text-3xl text-gold-gradient mb-1">{stat.value}</div>
                  <div className="text-xs text-[var(--zny-text-muted)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Product Grid */}
      <section className="py-16">
        <Container>
          <SectionHeading
            title="Sustainable Product Collection"
            subtitle="Eco-conscious gifts that combine functionality with environmental responsibility."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {ecoProducts.map((product) => (
              <div key={product.name} className="group glass rounded-2xl p-5 hover:border-green-500/30 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0 group-hover:border-[var(--zny-gold)]/40 group-hover:text-[var(--zny-gold)] transition-all duration-300 shadow-inner">
                    {product.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-base text-[var(--zny-silk)] mb-1 group-hover:text-green-400 transition-colors">{product.name}</h3>
                    <p className="text-xs text-[var(--zny-text-muted)] leading-relaxed mb-2">{product.desc}</p>
                    <span className="font-mono-data text-sm text-gold-gradient">{product.price}</span>
                    <span className="text-xs text-[var(--zny-text-muted)] ml-1">onwards</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ESG Certificate */}
      <section className="py-16">
        <Container>
          <div className="glass-lavender rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-8 h-8 text-[var(--zny-gold)]" />
                <h3 className="font-display text-2xl text-gold-gradient">Corporate ESG Impact Certificate</h3>
              </div>
              <p className="text-[var(--zny-text-muted)] leading-relaxed mb-4">
                Every eco-gifting order includes a downloadable ESG Impact Certificate detailing plastic offset, carbon reduction metrics, and tree planting verification — perfect for your company&apos;s CSR reporting.
              </p>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
                <Download className="w-4 h-4" />
                Download Sample Certificate
              </button>
            </div>
            <div className="w-full md:w-80 h-48 rounded-2xl bg-gradient-to-br from-green-900/30 to-[var(--zny-indigo)] flex items-center justify-center">
              <div className="text-center">
                <span className="text-5xl block mb-2"></span>
                <span className="font-display text-sm text-green-400">ESG Certified</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-4">
              Go Green with Your Next Order
            </h2>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-8">
              Request a custom sustainable hamper proposal tailored to your budget and ESG goals.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Eco-Friendly Quote
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
