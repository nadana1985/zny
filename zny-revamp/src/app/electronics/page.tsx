import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import LogoEngraver3D from "@/components/LogoEngraver3D";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import { ArrowRight, Cpu, Headphones, Watch, Keyboard, Speaker, Battery, Cable, Monitor, Calculator, Plane, Car, Zap, Upload, RotateCcw } from "lucide-react";

const techCategories = [
  { icon: <Headphones className="w-5 h-5" />, name: "Headphones, Neckbands & Earbuds", price: "₹1,000", desc: "Wireless TWS Earbuds, Bluetooth Neckbands" },
  { icon: <Watch className="w-5 h-5" />, name: "Smart Watches & Fitness Trackers", price: "₹1,500", desc: "Activity tracking, heart rate monitors" },
  { icon: <Keyboard className="w-5 h-5" />, name: "Keyboard, Mouse & Deskmats", price: "₹800", desc: "Wireless mice, RGB keyboards, desk mats" },
  { icon: <Speaker className="w-5 h-5" />, name: "Bluetooth Speakers", price: "₹1,200", desc: "High-fidelity portable speakers" },
  { icon: <Battery className="w-5 h-5" />, name: "Power Banks", price: "₹600", desc: "10000mAh anodized aluminum fast charge" },
  { icon: <Cable className="w-5 h-5" />, name: "Chargers, Cables & Sockets", price: "₹400", desc: "Multi-port PD 20W fast chargers" },
  { icon: <Monitor className="w-5 h-5" />, name: "Laptop Cooling Pads", price: "₹900", desc: "Ergonomic cooling solutions" },
  { icon: <Monitor className="w-5 h-5" />, name: "Laptop Tables", price: "₹1,100", desc: "Wooden & aluminum ergonomic tables" },
  { icon: <Calculator className="w-5 h-5" />, name: "Calculators & Writing Pads", price: "₹300", desc: "LCD writing pads, scientific calculators" },
  { icon: <Plane className="w-5 h-5" />, name: "Power Adapters & Travel Hubs", price: "₹700", desc: "GaN chargers, travel adapters" },
  { icon: <Car className="w-5 h-5" />, name: "Car Accessories", price: "₹500", desc: "Phone mounts, dual chargers, vacuums" },
];

const engravingSteps = [
  { step: "01", title: "Upload Logo", desc: "Drop your SVG or PNG vector logo", icon: <Upload className="w-5 h-5" /> },
  { step: "02", title: "Select Product", desc: "Powerbank, Earbuds, Desk Mat", icon: <Cpu className="w-5 h-5" /> },
  { step: "03", title: "Choose Finish", desc: "Laser Etch, Foil Stamp, UV Print", icon: <Zap className="w-5 h-5" /> },
  { step: "04", title: "3D Preview", desc: "360° real-time engraving preview", icon: <RotateCcw className="w-5 h-5" /> },
];

export const metadata: Metadata = {
  title: "Electronics & Tech Corporate Gifts | Zen N Youniq",
  description:
    "Bluetooth speakers, powerbanks, TWS earbuds, and smart watches with real-time 3D logo engraving. Starting from ₹300.",
  openGraph: {
    title: "Laser-Engraved Tech Gifts | Zen N Youniq",
    description:
      "11 curated tech gift categories with custom laser engraving and 3D preview.",
  },
};

export default function ElectronicsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--zny-violet)]/30 border border-[var(--zny-violet-light)]/20 mb-6">
                <Cpu className="w-4 h-4 text-[var(--zny-violet-light)]" />
                <span className="text-xs text-[var(--zny-violet-light)] font-medium">Tech Customization</span>
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
                Cutting-Edge Technology —{" "}
                <span className="text-gold-gradient">Elevated with Your Brand</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.3}>
              <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-8">
                Combine high-utility gadgets with laser-engraved corporate branding for gifts that matter.
              </p>
            </FadeUp>
            {/* 3D Render Showcase */}
            <ScaleIn delay={0.4}>
              <div className="relative rounded-3xl overflow-hidden glass border border-[var(--zny-gold)]/20 max-w-2xl mx-auto shadow-2xl">
                <img
                  src="/images/laser_tech_render_1785468134651.jpg"
                  alt="Laser-Engraved Executive Tech Set 3D Render"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between text-xs text-[var(--zny-silk)]">
                  <span className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[var(--zny-gold)]" /> Laser-Engraved Matte Black Powerbank &amp; TWS Earbuds
                  </span>
                  <span className="text-[var(--zny-gold)] font-semibold">Precision Engraved</span>
                </div>
              </div>
            </ScaleIn>
          </div>
        </Container>
      </section>

      {/* 3D Logo Engraving Studio */}
      <section className="py-16">
        <Container>
          <FadeUp>
            <div className="glass rounded-3xl p-6 md:p-10 border border-[var(--zny-gold)]/20 shadow-2xl mb-12">
              <h2 className="font-display text-2xl md:text-3xl text-[var(--zny-silk)] mb-6 text-center">
                Real-Time 3D Logo Engraving Studio
              </h2>
              <LogoEngraver3D />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {engravingSteps.map((step, i) => (
                <div key={step.step} className="relative text-center">
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mx-auto mb-4 text-[var(--zny-gold)]">
                    {step.icon}
                  </div>
                  <div className="font-mono-data text-xs text-[var(--zny-gold)]/60 mb-1">STEP {step.step}</div>
                  <h3 className="font-display text-base text-[var(--zny-silk)] mb-1">{step.title}</h3>
                  <p className="text-xs text-[var(--zny-text-muted)]">{step.desc}</p>
                  {i < engravingSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 -right-3 text-[var(--zny-gold)]/30">→</div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <div className="glass rounded-2xl p-6 max-w-md mx-auto">
                <p className="text-sm text-[var(--zny-text-muted)] mb-4">Upload your logo to see a real-time 3D preview</p>
                <label className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-[var(--zny-gold)]/30 transition-colors">
                  <Upload className="w-4 h-4 text-[var(--zny-text-muted)]" />
                  <span className="text-sm text-[var(--zny-text-muted)]">Drag & drop SVG/PNG logo</span>
                  <input type="file" className="hidden" accept=".svg,.png" />
                </label>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Tech Categories Grid */}
      <section className="py-16">
        <Container>
          <SectionHeading
            title="Tech Category Taxonomy"
            subtitle="11 curated tech gift categories with starting prices and customization options."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {techCategories.map((cat) => (
              <div key={cat.name} className="group glass rounded-xl p-5 hover:border-[var(--zny-violet-light)]/20 transition-all duration-300 cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--zny-violet)]/30 flex items-center justify-center text-[var(--zny-violet-light)] shrink-0">
                    {cat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-sm text-[var(--zny-silk)] mb-1 group-hover:text-[var(--zny-violet-light)] transition-colors">{cat.name}</h3>
                    <p className="text-xs text-[var(--zny-text-muted)] mb-2">{cat.desc}</p>
                    <span className="font-mono-data text-sm text-gold-gradient">{cat.price}</span>
                    <span className="text-xs text-[var(--zny-text-muted)] ml-1">onwards</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-4">
              Elevate Your Tech Gifting
            </h2>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-8">
              Get custom laser-engraved tech gift proposals with volume pricing in 60 seconds.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Tech Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
