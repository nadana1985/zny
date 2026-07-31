import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { Filter, Sparkles, Gift, Leaf, Rocket, PartyPopper, ArrowRight, Star, Package, Box, TreePine, Link as LinkIcon } from "lucide-react";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";

const filterTabs = [
  { label: "All Curations", icon: <Gift className="w-4 h-4" /> },
  { label: "Executive Hampers", icon: <Sparkles className="w-4 h-4" /> },
  { label: "Onboarding Kits", icon: <Rocket className="w-4 h-4" /> },
  { label: "Festive Specials", icon: <PartyPopper className="w-4 h-4" /> },
  { label: "Eco-Conscious", icon: <Leaf className="w-4 h-4" /> },
];

const hampers = [
  {
    title: "The Executive Suite",
    items: ["10000mAh Powerbank", "Thermal Flask", "Leather Journal", "Fountain Pen"],
    moq: "50 units",
    price: "₹3,500",
    badge: "Best Seller",
    image: "/images/products/zny_prod_2.png",
    gradient: "from-[var(--zny-violet)]/40 to-[var(--zny-indigo)]",
  },
  {
    title: "Sustainable Harmony",
    items: ["Bamboo Speaker", "Cork Charger", "Seed Paper Notebook", "Organic Tote"],
    moq: "50 units",
    price: "₹2,800",
    badge: "Eco Choice",
    image: "/images/products/zny_prod_5.png",
    gradient: "from-[var(--zny-emerald)]/40 to-[var(--zny-indigo)]",
  },
  {
    title: "Gourmet Indulgence",
    items: ["Badam Katli", "Belgian Chocolates", "Roasted Almonds", "Custom Tin Box"],
    moq: "100 units",
    price: "₹2,200",
    badge: "Festive Hit",
    image: "/images/products/zny_prod_6.png",
    gradient: "from-[#2a1520]/60 to-[var(--zny-indigo)]",
  },
  {
    title: "Tech Essentials",
    items: ["TWS Earbuds", "Wireless Mouse", "USB-C Hub", "Branded Desk Mat"],
    moq: "50 units",
    price: "₹4,000",
    badge: "New Launch",
    image: "/images/products/tech_hamper.jpg",
    gradient: "from-[#1a103a]/60 to-[var(--zny-indigo)]",
  },
  {
    title: "Wellness Retreat",
    items: ["Lavender Soap", "Bath Salts", "Face Serum", "Essential Oil"],
    moq: "50 units",
    price: "₹2,500",
    badge: "Self-Care",
    image: "/images/products/zny_prod_8.png",
    gradient: "from-[#0d1a16]/60 to-[var(--zny-indigo)]",
  },
  {
    title: "Premium Onboarding",
    items: ["Hoodie 320GSM", "Bamboo Bottle", "Desk Plant", "Welcome Card"],
    moq: "25 units",
    price: "₹3,800",
    badge: "HR Favorite",
    image: "/images/products/onboarding_hamper.jpg",
    gradient: "from-[#0e1628]/60 to-[var(--zny-indigo)]",
  },
];

const boxStyles = [
  { name: "Rigid Magnetic Lock Box", icon: <Package className="w-5 h-5 text-[var(--zny-gold)]" />, desc: "Premium rigid board with hidden magnetic closure" },
  { name: "Eco Kraft Box", icon: <Box className="w-5 h-5 text-[var(--zny-gold)]" />, desc: "Biodegradable kraft paper with custom printing" },
  { name: "Wooden Basket Tray", icon: <TreePine className="w-5 h-5 text-[var(--zny-gold)]" />, desc: "Handcrafted wooden tray with satin lining" },
];

export const metadata: Metadata = {
  title: "Curated Gift Sets | Zen N Youniq",
  description:
    "Explore hand-curated corporate gift hampers — executive suites, eco-hampers, gourmet indulgence, and tech essentials. Flexible MOQs from 25 units.",
  openGraph: {
    title: "Curated Corporate Gift Hampers | Zen N Youniq",
    description:
      "Premium gift sets combining luxury craftsmanship, laser-engraved tech, and eco-conscious presentation.",
  },
};

export default function OurCurationsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp delay={0.1}>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
                Curated Gift Sets —{" "}
                <span className="text-gold-gradient">Designed for Impact</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-8">
                Explore our hand-curated hampers combining luxury craftsmanship, laser-engraved tech, and eco-conscious presentation.
              </p>
            </FadeUp>
            {/* 3D Render Showcase */}
            <ScaleIn delay={0.3}>
              <div className="relative rounded-3xl overflow-hidden glass border border-[var(--zny-gold)]/20 max-w-2xl mx-auto shadow-2xl mb-12 group">
                <img
                  src="/images/executive_hamper_render_1785468099443.jpg"
                  alt="Executive Hamper Box 3D Render"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center justify-between text-xs text-[var(--zny-silk)]">
                  <span className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[var(--zny-gold)]" /> Royal Purple Rigid Box with Satin Ribbon &amp; Leather Journal
                  </span>
                  <span className="text-[var(--zny-gold)] font-semibold">Flagship Hamper</span>
                </div>
              </div>
            </ScaleIn>
          </div>
        </Container>
      </section>

      {/* Filter Tabs */}
      <section className="pb-8">
        <Container>
          <FadeUp delay={0.4}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {filterTabs.map((tab, i) => (
                <button
                  key={tab.label}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    i === 0
                      ? "bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] shadow-lg shadow-[var(--zny-gold)]/20"
                      : "glass text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] hover:border-[var(--zny-gold)]/20"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Hamper Grid */}
      <section className="py-12">
        <Container>
          <AnimatedContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hampers.map((hamper) => (
              <AnimatedItem key={hamper.title}>
                <div
                  className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${hamper.gradient} border border-white/5 hover:border-[var(--zny-gold)]/20 transition-all duration-500 hover:shadow-xl hover:shadow-black/20 h-full flex flex-col justify-between`}
                >
                  {/* Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[var(--zny-gold)] text-[var(--zny-obsidian)]">
                      {hamper.badge}
                    </span>
                  </div>

                  <div className="p-6">
                    {/* Scraped Real Product Photo */}
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-black/20">
                      <img
                        src={hamper.image}
                        alt={hamper.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <h3 className="font-display text-xl text-[var(--zny-silk)] mb-3">{hamper.title}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {hamper.items.map((item) => (
                        <span key={item} className="px-2.5 py-1 text-xs rounded-lg bg-white/5 text-[var(--zny-text-muted)]">
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div>
                        <span className="font-mono-data text-lg text-gold-gradient">{hamper.price}</span>
                        <span className="text-xs text-[var(--zny-text-muted)] ml-2">/ box</span>
                      </div>
                      <div className="text-xs text-[var(--zny-text-muted)]">MOQ: {hamper.moq}</div>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <a
                      href="/contact"
                      className="w-full py-3 glass rounded-xl text-sm font-medium text-[var(--zny-silk)] hover:border-[var(--zny-gold)]/30 transition-all duration-300 flex items-center justify-center gap-2 group-hover:text-[var(--zny-gold)]"
                    >
                      Inspect Contents
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </Container>
      </section>

      {/* Box Builder CTA */}
      <section className="py-20">
        <Container>
          <SectionHeading
            title="Build Your Custom Hamper"
            subtitle="Choose your box style, add products, customize branding — all in 4 simple steps."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {boxStyles.map((box) => (
              <div key={box.name} className="glass rounded-2xl p-6 text-center hover:border-[var(--zny-gold)]/20 transition-colors duration-300 cursor-pointer">
                <span className="text-4xl block mb-4">{box.icon}</span>
                <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2">{box.name}</h3>
                <p className="text-xs text-[var(--zny-text-muted)]">{box.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Start Customizing
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      {/* Zen Choice Link */}
      <section className="py-12">
        <Container>
          <div className="glass-lavender rounded-3xl p-8 md:p-12 text-center border border-[var(--zny-gold)]/20 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/30 flex items-center justify-center mx-auto mb-4">
              <LinkIcon className="w-8 h-8 text-[var(--zny-gold)]" />
            </div>
            <h3 className="font-display text-2xl text-gold-gradient mb-3">Zen Choice Link</h3>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-6">
              Send a digital choice link to your remote employees. Let them pick their preferred hamper variation — or donate to a social cause on your behalf.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 glass rounded-full text-sm font-medium text-[var(--zny-silk)] hover:border-[var(--zny-gold)]/30 transition-all duration-300">
              Learn More <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
