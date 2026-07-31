import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Lamp, Flame, Sprout, Image as ImageIcon, Wind, Gift, Monitor } from "lucide-react";

const lifestyleProducts = [
  { icon: <Lamp className="w-6 h-6 text-[var(--zny-gold)]" />, category: "Candles & Lamps", items: ["Hand-poured Soy Wax Candles", "Brass/Gold Metallic Lamps", "Scented Pillar Candles"] },
  { icon: <Flame className="w-6 h-6 text-[var(--zny-gold)]" />, category: "Tealight Holders", items: ["Sculptural Concrete Holders", "Brass Tealight Holders", "Glass Hurricane Lamps"] },
  { icon: <Sprout className="w-6 h-6 text-[var(--zny-gold)]" />, category: "Table Planters", items: ["Self-Watering Desk Planters", "Succulent Arrangements", "Ceramic Herb Pots"] },
  { icon: <ImageIcon className="w-6 h-6 text-[var(--zny-gold)]" />, category: "Photo Frames", items: ["Bespoke Wooden Frames", "Metallic Desktop Frames", "Acrylic Display Frames"] },
  { icon: <Wind className="w-6 h-6 text-[var(--zny-gold)]" />, category: "Diffusers", items: ["Natural Reed Diffusers", "Potpourri Packs", "Car/Room Fresheners"] },
  { icon: <Gift className="w-6 h-6 text-[var(--zny-gold)]" />, category: "Executive Desk", items: ["Brass Pen Stands", "Marble Paperweights", "Crystal Awards"] },
];

export const metadata: Metadata = {
  title: "Lifestyle & Office Gifts | Zen N Youniq",
  description:
    "Scented candles, desk planters, reed diffusers, photo frames, and executive desk accessories for modern workspaces.",
  openGraph: {
    title: "Corporate Lifestyle Gifts | Zen N Youniq",
    description:
      "Thoughtful lifestyle gifts for modern workspaces — candles, planters, diffusers, and more.",
  },
};

export default function OthersPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Thoughtful Lifestyle Gifts for{" "}
              <span className="text-gold-gradient">Modern Workspaces</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto">
              Candles, planters, reed diffusers, frames, and executive desk accessories for the perfect finishing touch.
            </p>
          </div>
        </Container>
      </section>

      {/* Desk Scene Visualizer */}
      <section className="py-16">
        <Container>
          <div className="glass rounded-3xl p-8 md:p-12">
            <h2 className="font-display text-2xl md:text-3xl text-[var(--zny-silk)] mb-4 text-center">
              Executive Desk Scene Visualizer
            </h2>
            <p className="text-[var(--zny-text-muted)] text-center mb-8 max-w-lg mx-auto">
              Drag and place decor items onto a virtual executive desk to see how they look together in a corporate office setting.
            </p>
            <div className="aspect-[16/9] max-w-3xl mx-auto rounded-2xl bg-gradient-to-br from-[#1a1218]/60 to-[var(--zny-indigo)] border border-white/5 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/30 flex items-center justify-center text-[var(--zny-gold)] mx-auto mb-4">
                  <Monitor className="w-8 h-8" />
                </div>
                <p className="text-sm text-[var(--zny-text-muted)] mb-4">Interactive 2.5D desk scene — drag items to visualize</p>
                <div className="flex items-center justify-center gap-3">
                  {[
                    <Lamp key="lamp" className="w-5 h-5 text-[var(--zny-gold)]" />,
                    <Sprout key="sprout" className="w-5 h-5 text-[var(--zny-gold)]" />,
                    <ImageIcon key="image" className="w-5 h-5 text-[var(--zny-gold)]" />,
                    <Wind key="wind" className="w-5 h-5 text-[var(--zny-gold)]" />
                  ].map((iconItem, idx) => (
                    <div key={idx} className="w-10 h-10 rounded-lg glass flex items-center justify-center cursor-grab hover:border-[var(--zny-gold)]/40 transition-all">
                      {iconItem}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product Catalog */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Lifestyle Gift Collection" subtitle="High-resolution lifestyle photography for every workspace accent." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lifestyleProducts.map((cat) => (
              <div key={cat.category} className="group glass rounded-2xl p-6 hover:border-[var(--zny-gold)]/30 hover:bg-white/[0.08] transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-[var(--zny-gold)]/50 transition-all duration-300 shadow-inner">
                  {cat.icon}
                </div>
                <h3 className="font-display text-lg text-[var(--zny-silk)] mb-3 group-hover:text-[var(--zny-gold)] transition-colors">{cat.category}</h3>
                <ul className="space-y-1.5">
                  {cat.items.map((item) => (
                    <li key={item} className="text-sm text-[var(--zny-text-muted)] flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[var(--zny-gold)]/40 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Lifestyle Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
