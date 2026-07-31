import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import UnboxingViewport3D from "@/components/UnboxingViewport3D";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import { ArrowRight, Package, Box, ShoppingBag, Layers, Ribbon, TreePine } from "lucide-react";

const boxArchitectures = [
  { icon: <Package className="w-6 h-6 text-[var(--zny-gold)]" />, name: "Rigid Magnetic Lock Box", desc: "Premium rigid board with hidden magnetic closure" },
  { icon: <Layers className="w-6 h-6 text-[var(--zny-gold)]" />, name: "Pull-Out Drawer Box", desc: "Smooth sliding drawer with branded exterior" },
  { icon: <Box className="w-6 h-6 text-[var(--zny-gold)]" />, name: "Eco Kraft Box", desc: "Biodegradable kraft paper with custom printing" },
  { icon: <TreePine className="w-6 h-6 text-[var(--zny-gold)]" />, name: "Wooden Basket Tray", desc: "Handcrafted wooden tray with satin lining" },
  { icon: <ShoppingBag className="w-6 h-6 text-[var(--zny-gold)]" />, name: "Jute & Cotton Tote Bags", desc: "Custom printed sustainable fabric bags" },
];

const ribbonOptions = [
  { name: "Gold Satin", color: "bg-yellow-500" },
  { name: "Royal Purple", color: "bg-purple-600" },
  { name: "Forest Green", color: "bg-green-700" },
  { name: "Champagne", color: "bg-amber-300" },
];

const foilOptions = [
  { name: "Gold Foil", desc: "Warm metallic gold stamp" },
  { name: "Silver Foil", desc: "Cool metallic silver finish" },
  { name: "Blind Emboss", desc: "Subtle pressed impression" },
];

const bags = [
  "Jute Bags", "Cotton Bags", "Jute Document Folders", "Jute Bottle Bags",
  "Tote Bags", "Laptop Sleeves", "Jacquard Sling Bags", "Drawstring Pouches",
  "Cosmetic Pouches", "Duffle Bags",
];

const boxes = [
  "Rigid Flap Boxes", "Sweet & Confectionery Boxes", "Eco Kraft Boxes",
  "Wooden Trays", "Handwoven Baskets",
];

export const metadata: Metadata = {
  title: "Packaging — Boxes, Bags & Trays | Zen N Youniq",
  description:
    "Rigid magnetic lock boxes, eco kraft, handcrafted wooden trays, jute bags, and satin ribbons with gold foil stamping.",
  openGraph: {
    title: "Luxury Gift Packaging | Zen N Youniq",
    description:
    "Exquisite packaging — the unboxing experience. Magnetic boxes, wooden trays, and custom ribbons.",
  },
};

export default function BoxesBagsTraysPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp delay={0.1}>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
                Exquisite Packaging —{" "}
                <span className="text-gold-gradient">The Unboxing Experience</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-10">
                From rigid magnetic lock boxes to eco jute bags — the presentation is as impactful as the gift.
              </p>
            </FadeUp>
          </div>

          {/* 3D Unboxing Viewport */}
          <ScaleIn delay={0.3}>
            <div className="glass rounded-3xl p-6 md:p-10 border border-[var(--zny-gold)]/20 shadow-2xl max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl text-[var(--zny-silk)] mb-6 text-center">
                Interactive 3D Unboxing Viewport
              </h2>
              <UnboxingViewport3D />
            </div>
          </ScaleIn>
        </Container>
      </section>

      {/* Box Architecture */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Box Architecture Selector" subtitle="Choose from our premium packaging styles." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {boxArchitectures.map((box) => (
              <div key={box.name} className="group glass rounded-2xl p-6 hover:border-[var(--zny-gold)]/30 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer text-center">
                <div className="w-14 h-14 rounded-2xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:border-[var(--zny-gold)]/50 transition-all duration-300 shadow-inner">
                  {box.icon}
                </div>
                <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2 group-hover:text-[var(--zny-gold)] transition-colors">{box.name}</h3>
                <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Ribbon & Foil */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-8">
              <h3 className="font-display text-xl text-[var(--zny-silk)] mb-6">Satin Ribbon Colors</h3>
              <div className="flex flex-wrap gap-3">
                {ribbonOptions.map((r) => (
                  <button key={r.name} className="flex items-center gap-2 px-4 py-2 glass rounded-lg hover:border-[var(--zny-gold)]/20 transition-all duration-300">
                    <div className={`w-4 h-4 rounded-full ${r.color}`} />
                    <span className="text-sm text-[var(--zny-silk)]">{r.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-8">
              <h3 className="font-display text-xl text-[var(--zny-silk)] mb-6">Foil Logo Stamp</h3>
              <div className="space-y-3">
                {foilOptions.map((f) => (
                  <div key={f.name} className="flex items-center gap-3 px-4 py-3 glass rounded-lg hover:border-[var(--zny-gold)]/20 transition-all duration-300 cursor-pointer">
                    <Ribbon className="w-5 h-5 text-[var(--zny-gold)]" />
                    <div>
                      <span className="text-sm text-[var(--zny-silk)]">{f.name}</span>
                      <span className="text-xs text-[var(--zny-text-muted)] ml-2">{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Catalog Grid */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Packaging Catalog" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg text-gold-gradient mb-4">Bags</h3>
              <div className="flex flex-wrap gap-2">
                {bags.map((b) => (
                  <span key={b} className="px-3 py-1.5 text-xs rounded-lg bg-white/5 text-[var(--zny-text-muted)]">{b}</span>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg text-gold-gradient mb-4">Boxes & Trays</h3>
              <div className="flex flex-wrap gap-2">
                {boxes.map((b) => (
                  <span key={b} className="px-3 py-1.5 text-xs rounded-lg bg-white/5 text-[var(--zny-text-muted)]">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Customize Packaging <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
