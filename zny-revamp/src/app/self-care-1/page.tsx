import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Flower2, Sparkles, Sun, Heart, Moon, Feather, ShieldCheck, CheckCircle2 } from "lucide-react";

const moodNotes = [
  { icon: <Moon className="w-6 h-6 text-purple-400" />, name: "Relax & Unwind", desc: "Lavender oils, bath salts, chamomile masks", color: "border-purple-500/20", bg: "bg-purple-500/10" },
  { icon: <Sun className="w-6 h-6 text-amber-400" />, name: "Energize & Refresh", desc: "Citrus scrubs, green tea cleansers, organic soaps", color: "border-amber-500/20", bg: "bg-amber-500/10" },
  { icon: <Sparkles className="w-6 h-6 text-[var(--zny-gold)]" />, name: "Luxe Grounding", desc: "Sandalwood elixir, botanical balms, body lotions", color: "border-[var(--zny-gold)]/20", bg: "bg-[var(--zny-gold)]/10" },
];

const faceProducts = ["Face Cleanser", "Gel Serum", "Face Elixir", "Sunscreen", "Sheet Masks", "Lip Balm"];
const bodyProducts = ["Body Wash", "Body Butter", "Body Lotion", "Himalayan Bath Salts", "Handmade Soaps", "Body Scrubs"];
const hairProducts = ["Hair Care Oils", "Shampoo Bars", "Artisanal Fragrances", "Perfumes"];

export const metadata: Metadata = {
  title: "Self-Care & Wellness Gifts | Zen N Youniq",
  description:
    "Aromatherapy kits, organic soaps, and spa sets for employee wellness programs. Hand-poured by women artisans in Tamil Nadu.",
  openGraph: {
    title: "Luxury Self-Care Corporate Gifts | Zen N Youniq",
    description:
      "Indulgent self-care products — luxury and relaxation for workplace wellness.",
  },
};

export default function SelfCarePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-500/20 mb-6">
              <Flower2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">Wellness & Self-Care</span>
            </div>
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Indulgent Self-Care —{" "}
              <span className="text-gold-gradient">Luxury &amp; Relaxation</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-8">
              Bringing luxury and relaxation to workplace wellness with artisanal spa-grade products.
            </p>
            {/* 3D Render Showcase */}
            <div className="relative rounded-3xl overflow-hidden glass border border-purple-500/20 max-w-2xl mx-auto shadow-2xl">
              <img
                src="/images/self_care_render_1785468181320.jpg"
                alt="Luxury Spa &amp; Self-Care Set 3D Render"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between text-xs text-[var(--zny-silk)]">
                <span> Organic Lavender Soap, Amber Dropper &amp; Himalayan Salt Set</span>
                <span className="text-purple-400 font-semibold">Spa-Grade Wellness</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Aromatherapy Mood Notes */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Aromatherapy Mood Notes" subtitle="Filter self-care products by sensory mood benefit." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {moodNotes.map((mood) => (
              <div key={mood.name} className={`group glass rounded-2xl p-6 text-center border ${mood.color} hover:border-[var(--zny-gold)]/40 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer`}>
                <div className={`w-14 h-14 rounded-2xl ${mood.bg} border ${mood.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:border-[var(--zny-gold)]/50 transition-all duration-300 shadow-inner`}>
                  {mood.icon}
                </div>
                <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2 group-hover:text-[var(--zny-gold)] transition-colors">{mood.name}</h3>
                <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">{mood.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-6 border hover:border-purple-500/30 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="font-display text-lg text-gold-gradient">Face Collection</h3>
              </div>
              <div className="space-y-3">
                {faceProducts.map((p) => (
                  <div key={p} className="flex items-center gap-2 text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-silk)] transition-colors cursor-pointer group">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400/60 group-hover:text-purple-400 transition-colors" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-6 border hover:border-amber-500/30 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-amber-400" />
                <h3 className="font-display text-lg text-gold-gradient">Body Care</h3>
              </div>
              <div className="space-y-3">
                {bodyProducts.map((p) => (
                  <div key={p} className="flex items-center gap-2 text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-silk)] transition-colors cursor-pointer group">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400/60 group-hover:text-amber-400 transition-colors" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-6 border hover:border-[var(--zny-gold)]/30 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Sun className="w-5 h-5 text-[var(--zny-gold)]" />
                <h3 className="font-display text-lg text-gold-gradient">Hair &amp; Fragrance</h3>
              </div>
              <div className="space-y-3">
                {hairProducts.map((p) => (
                  <div key={p} className="flex items-center gap-2 text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-silk)] transition-colors cursor-pointer group">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--zny-gold)]/60 group-hover:text-[var(--zny-gold)] transition-colors" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Artisan Spotlight */}
      <section className="py-16">
        <Container>
          <div className="glass-lavender rounded-3xl p-8 md:p-12 text-center border border-[var(--zny-gold)]/20 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/30 flex items-center justify-center mx-auto mb-4">
              <Flower2 className="w-8 h-8 text-[var(--zny-gold)]" />
            </div>
            <h3 className="font-display text-2xl text-gold-gradient mb-3">Artisan Creator Spotlight</h3>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto leading-relaxed">
              Our self-care products are hand-poured by small-scale women artisans who blend essential oils in small batches. Each purchase directly supports their livelihood and preserves traditional soap-making craft.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Wellness Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
