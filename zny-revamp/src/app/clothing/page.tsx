import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Shirt, Palette, Ruler, Star, Sparkles, Layers, Scissors, Crown, UserCheck } from "lucide-react";

const gsmLevels = [
  { gsm: "180 GSM", desc: "Lightweight Bio-wash Combed Cotton — Ideal for summer events", color: "bg-green-500" },
  { gsm: "240 GSM", desc: "Pique Knit Cotton — Executive Polo Shirts", color: "bg-blue-500" },
  { gsm: "320 GSM", desc: "Heavyweight Fleece — Winter Hoodies & Sweatshirts", color: "bg-purple-500" },
];

const garmentTypes = [
  { name: "Round Neck Tee", price: "₹500", icon: <Shirt className="w-5 h-5 text-[var(--zny-gold)]" /> },
  { name: "Collar Polo", price: "₹700", icon: <UserCheck className="w-5 h-5 text-[var(--zny-gold)]" /> },
  { name: "Unisex Hoodie", price: "₹1,000", icon: <Sparkles className="w-5 h-5 text-[var(--zny-gold)]" /> },
  { name: "Zip Sweatshirt", price: "₹900", icon: <Layers className="w-5 h-5 text-[var(--zny-gold)]" /> },
  { name: "Custom Socks", price: "₹200", icon: <Scissors className="w-5 h-5 text-[var(--zny-gold)]" /> },
  { name: "Caps & Beanies", price: "₹300", icon: <Crown className="w-5 h-5 text-[var(--zny-gold)]" /> },
];

const logoTechniques = [
  { name: "High-Density Embroidery", desc: "Raised 3D stitched logos" },
  { name: "Screen Printing", desc: "Vibrant multi-color flat prints" },
  { name: "DTF Heat Transfer", desc: "Photo-quality detailed transfers" },
  { name: "Woven Patch", desc: "Premium stitched fabric patches" },
];

const colors = ["Navy Blue", "Charcoal Gray", "Bottle Green", "Crisp White", "Royal Blue", "Black", "Maroon", "Teal"];

export const metadata: Metadata = {
  title: "Custom Corporate Apparel | Zen N Youniq",
  description:
    "320 GSM heavyweight hoodies, polos, and tees with 3D garment logo customizer. Embroidery, screen print, DTF transfer, woven patch.",
  openGraph: {
    title: "Corporate Apparel & Branded Clothing | Zen N Youniq",
    description:
      "Custom corporate apparel crafted for comfort and identity. From ₹500.",
  },
};

export default function ClothingPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Custom Corporate Apparel —{" "}
              <span className="text-gold-gradient">Crafted for Comfort &amp; Identity</span>
            </h1>
</FadeUp>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-6 mb-8">
              <div className="glass rounded-xl px-5 py-3">
                <span className="text-xs text-[var(--zny-text-muted)]">T-Shirts &amp; Shirts from</span>
                <span className="font-mono-data text-lg text-gold-gradient ml-2">₹500</span>
              </div>
              <div className="glass rounded-xl px-5 py-3">
                <span className="text-xs text-[var(--zny-text-muted)]">Premium Hoodies from</span>
                <span className="font-mono-data text-lg text-gold-gradient ml-2">₹1,000</span>
              </div>
            </div>
            {/* 3D Render Showcase */}
            <div className="relative rounded-3xl overflow-hidden glass border border-[var(--zny-gold)]/20 max-w-2xl mx-auto shadow-2xl">
              <img
                src="/images/apparel_hoodie_render_1785468151113.jpg"
                alt="Corporate Heavyweight Hoodie 3D Render"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between text-xs text-[var(--zny-silk)]">
                <span> 320 GSM Heavyweight Indigo Hoodie with Gold Chest Embroidery</span>
                <span className="text-[var(--zny-gold)] font-semibold">3D Apparel Studio</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3D Garment Customizer */}
      <section className="py-16">
        <Container>
          <div className="glass rounded-3xl p-8 md:p-12">
            <h2 className="font-display text-2xl md:text-3xl text-[var(--zny-silk)] mb-8 text-center">
              3D Garment Logo Customizer Studio
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {["Select Garment", "Upload Logo", "Choose Technique", "360° Preview"].map((step, i) => (
                <div key={step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-display font-bold flex items-center justify-center mx-auto mb-3">
                    {i + 1}
                  </div>
                  <p className="text-sm text-[var(--zny-silk)]">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {garmentTypes.map((g) => (
                <button key={g.name} className="group glass rounded-xl p-4 text-center hover:border-[var(--zny-gold)]/40 hover:bg-white/[0.08] transition-all duration-300 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                    {g.icon}
                  </div>
                  <span className="text-xs text-[var(--zny-silk)] block mb-1 group-hover:text-[var(--zny-gold)] transition-colors">{g.name}</span>
                  <span className="font-mono-data text-xs text-gold-gradient">{g.price}</span>
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* GSM Slider */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Fabric Density (GSM)" subtitle="Choose the perfect fabric weight for your apparel." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gsmLevels.map((level) => (
              <div key={level.gsm} className="glass rounded-2xl p-6 text-center">
                <div className={`w-16 h-16 rounded-full ${level.color}/20 flex items-center justify-center mx-auto mb-4`}>
                  <span className="font-mono-data text-lg font-bold text-gold-gradient">{level.gsm.split(" ")[0]}</span>
                </div>
                <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2">{level.gsm}</h3>
                <p className="text-sm text-[var(--zny-text-muted)]">{level.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Logo Techniques */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Logo Application Techniques" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {logoTechniques.map((tech) => (
              <div key={tech.name} className="glass rounded-xl p-5 text-center hover:border-[var(--zny-gold)]/20 transition-all duration-300">
                <h3 className="font-display text-sm text-[var(--zny-silk)] mb-1">{tech.name}</h3>
                <p className="text-xs text-[var(--zny-text-muted)]">{tech.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Color Swatches */}
      <section className="py-12">
        <Container>
          <h3 className="font-display text-xl text-[var(--zny-silk)] text-center mb-6">Available Colors</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {colors.map((c) => (
              <span key={c} className="px-4 py-2 glass rounded-lg text-xs text-[var(--zny-text-secondary)] hover:text-[var(--zny-gold)] hover:border-[var(--zny-gold)]/20 transition-all duration-300 cursor-pointer">
                {c}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Apparel Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
