import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroShaderCanvas from "@/components/HeroShaderCanvas";
import Container from "@/components/Container";
import BentoCard from "@/components/BentoCard";
import ClientLogoTicker from "@/components/ClientLogoTicker";
import SectionHeading from "@/components/SectionHeading";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn, SlideInLeft, SlideInRight, FloatingItem } from "@/components/Motion";
import { Search, Sparkles, Zap, Shield, Heart, Gift, ArrowRight, Star, ChevronRight, Leaf, Laptop, Cookie, Shirt, Package, Flame, Lightbulb } from "lucide-react";

const bentoItems = [
  {
    title: "Executive Hampers",
    description: "Premium laser-engraved tech, leather journals, and luxury flasks for C-suite gifting.",
    href: "/our-curations",
    icon: <Gift className="w-6 h-6 text-[var(--zny-gold)]" />,
    gradient: "from-[var(--zny-violet)]/40 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
  {
    title: "Eco-Friendly",
    description: "Sustainable bamboo, cork, and organic cotton gifts with ESG impact certificates.",
    href: "/eco-friendly",
    icon: <Leaf className="w-6 h-6 text-emerald-400" />,
    gradient: "from-[var(--zny-emerald)]/40 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
  {
    title: "Electronics & Tech",
    description: "Bluetooth speakers, powerbanks, and TWS earbuds with real-time 3D logo engraving.",
    href: "/electronics",
    icon: <Laptop className="w-6 h-6 text-purple-400" />,
    gradient: "from-[#1a103a]/60 to-[var(--zny-indigo)]",
    span: "row" as const,
  },
  {
    title: "Gourmet Sweets",
    description: "Artisanal Mysore Pak, Badam Katli, Belgian chocolates in custom gold tin boxes.",
    href: "/food-and-confectionery-1",
    icon: <Cookie className="w-6 h-6 text-amber-400" />,
    gradient: "from-[#2a1520]/60 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
  {
    title: "Clothing & Apparel",
    description: "320 GSM heavyweight hoodies, polos, and tees with 3D garment logo customizer.",
    href: "/clothing",
    icon: <Shirt className="w-6 h-6 text-blue-400" />,
    gradient: "from-[#0e1628]/60 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
  {
    title: "Self-Care & Wellness",
    description: "Aromatherapy kits, organic soaps, and spa sets for employee wellness programs.",
    href: "/self-care-1",
    icon: <Sparkles className="w-6 h-6 text-purple-400" />,
    gradient: "from-[#0d1a16]/60 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
  {
    title: "Boxes, Bags & Trays",
    description: "Magnetic lock boxes, eco kraft, and handcrafted wooden trays with gold foil stamping.",
    href: "/boxes-bags-trays",
    icon: <Package className="w-6 h-6 text-amber-400" />,
    gradient: "from-[#1a1510]/60 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
  {
    title: "Office & Lifestyle",
    description: "Scented candles, desk planters, reed diffusers, and executive desk accessories.",
    href: "/others",
    icon: <Flame className="w-6 h-6 text-orange-400" />,
    gradient: "from-[#1a1218]/60 to-[var(--zny-indigo)]",
    span: "col" as const,
  },
];

const stats = [
  { value: "500+", label: "Gift SKUs" },
  { value: "10K+", label: "Orders Delivered" },
  { value: "98%", label: "Client Retention" },
  { value: "60s", label: "Quote Speed" },
];

export const metadata: Metadata = {
  title: "Zen N Youniq | Bespoke Luxury Corporate Gifting",
  description:
    "Crafting bespoke luxury gifting experiences for enterprises. AI-powered custom hampers, laser-engraved tech, sustainable eco-gifts, and artisanal curations across India.",
  openGraph: {
    title: "Zen N Youniq | Bespoke Luxury Corporate Gifting",
    description:
      "Instant custom quotes in 60 seconds. 500+ premium gift SKUs with flexible MOQs.",
    url: "https://zny.co.in",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroShaderCanvas />
        <div className="relative z-10 w-full">
          <Container>
            <div className="max-w-4xl mx-auto text-center pt-32 pb-20">
              {/* Trust Badge */}
              <FadeUp delay={0.1}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-float border border-[var(--zny-gold)]/20 shadow-lg shadow-[var(--zny-gold)]/5">
                  <Sparkles className="w-4 h-4 text-[var(--zny-gold)]" />
                  <span className="text-xs text-[var(--zny-text-secondary)] font-medium">
                    Trusted by leading enterprises including KBL, Temenos, &amp; KLA+
                  </span>
                </div>
              </FadeUp>

              {/* H1 */}
              <FadeUp delay={0.2}>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] mb-6">
                  <span className="text-[var(--zny-silk)]">Crafting Bespoke </span>
                  <span className="text-gold-gradient">Luxury Experiences</span>
                  <span className="text-[var(--zny-silk)]"> — On Brand, On Point.</span>
                </h1>
              </FadeUp>

              {/* Subtext */}
              <FadeUp delay={0.3}>
                <p className="text-[var(--zny-text-muted)] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                  Instant custom quotes in under 60 seconds • Flexible MOQs available • AI-powered gift concierge
                </p>
              </FadeUp>

              {/* In-Hero Live Filter Card */}
              <ScaleIn delay={0.4}>
                <div className="glass rounded-2xl p-4 md:p-6 max-w-2xl mx-auto mb-10 border border-[var(--zny-gold)]/20 shadow-2xl">
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1 relative">
                      <select defaultValue="" className="w-full bg-[#0E0C1C] border border-white/10 rounded-xl pl-3.5 pr-10 py-3 text-sm text-[var(--zny-silk)] truncate appearance-none cursor-pointer focus:border-[var(--zny-gold)]/40 focus:outline-none transition-colors">
                        <option value="" className="bg-[#0E0C1C] text-[var(--zny-gold)] font-medium py-2">Occasion</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">Corporate Summit</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">Employee Onboarding</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">Festive Celebration</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">Client Appreciation</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">Wedding Curation</option>
                      </select>
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 w-4 h-4 text-[var(--zny-gold)] pointer-events-none" />
                    </div>
                    <div className="flex-1 relative">
                      <select defaultValue="" className="w-full bg-[#0E0C1C] border border-white/10 rounded-xl pl-3.5 pr-10 py-3 text-sm text-[var(--zny-silk)] truncate appearance-none cursor-pointer focus:border-[var(--zny-gold)]/40 focus:outline-none transition-colors">
                        <option value="" className="bg-[#0E0C1C] text-[var(--zny-gold)] font-medium py-2">Budget</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">₹500 - ₹1,500</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">₹1,500 - ₹3,000</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">₹3,000 - ₹5,000</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">₹5,000+</option>
                      </select>
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 w-4 h-4 text-[var(--zny-gold)] pointer-events-none" />
                    </div>
                    <div className="flex-1 relative">
                      <select defaultValue="" className="w-full bg-[#0E0C1C] border border-white/10 rounded-xl pl-3.5 pr-10 py-3 text-sm text-[var(--zny-silk)] truncate appearance-none cursor-pointer focus:border-[var(--zny-gold)]/40 focus:outline-none transition-colors">
                        <option value="" className="bg-[#0E0C1C] text-[var(--zny-gold)] font-medium py-2">Quantity</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">50 - 100 Units</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">100 - 500 Units</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">500 - 1000 Units</option>
                        <option className="bg-[#0E0C1C] text-[var(--zny-silk)] py-2">1000+ Units</option>
                      </select>
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 w-4 h-4 text-[var(--zny-gold)] pointer-events-none" />
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-[var(--zny-gold)]/20 transition-all duration-300 flex items-center gap-2 justify-center shrink-0">
                      <Search className="w-4 h-4" />
                      Find Gifts
                    </button>
                  </div>
                </div>
              </ScaleIn>

              {/* CTA Buttons */}
              <FadeUp delay={0.5}>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                  <a
                    href="/our-curations"
                    className="px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                    Explore Curations
                  </a>
                  <a
                    href="/contact"
                    className="px-8 py-4 glass text-[var(--zny-silk)] font-semibold rounded-full hover:border-[var(--zny-gold)]/30 transition-all duration-300"
                  >
                    Get Custom Quote
                  </a>
                </div>
              </FadeUp>

              {/* Loop & Tie Style Floating Levitating Showcase Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {[
                  {
                    title: "Executive Onboarding Box",
                    tag: "Choice-Based Curation",
                    price: "₹2,499",
                    image: "/images/products/onboarding_hamper.jpg",
                    delayIndex: 0,
                  },
                  {
                    title: "Laser Tech Essentials",
                    tag: "3D Engraving Ready",
                    price: "₹3,999",
                    image: "/images/products/tech_hamper.jpg",
                    delayIndex: 1,
                  },
                  {
                    title: "Aromatherapy Spa Set",
                    tag: "Artisan Handcrafted",
                    price: "₹1,850",
                    image: "/images/self_care_render_1785468181320.jpg",
                    delayIndex: 2,
                  },
                ].map((card, idx) => (
                  <FloatingItem key={card.title} index={idx} className="h-full">
                    <div className="group glass rounded-2xl p-4 border border-white/10 hover:border-[var(--zny-gold)]/40 hover:shadow-2xl hover:shadow-[var(--zny-gold)]/10 transition-all duration-500 text-left h-full flex flex-col justify-between">
                      <div>
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3 border border-white/5">
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full glass border border-[var(--zny-gold)]/30 text-[10px] text-[var(--zny-gold)] font-medium">
                            {card.tag}
                          </span>
                        </div>
                        <h4 className="font-display text-sm text-[var(--zny-silk)] mb-1 group-hover:text-[var(--zny-gold)] transition-colors">
                          {card.title}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-2">
                        <span className="font-mono-data text-xs text-gold-gradient">{card.price}</span>
                        <span className="text-[10px] text-[var(--zny-gold)] font-medium flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          Preview <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </FloatingItem>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Client Logo Ticker */}
      <ClientLogoTicker />

      {/* Stats Section */}
      <section className="py-20">
        <Container>
          <AnimatedContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <AnimatedItem key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl text-gold-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--zny-text-muted)]">{stat.label}</div>
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </Container>
      </section>

      {/* ZenAI Concierge Section */}
      <section className="py-20">
        <Container>
          <ScaleIn>
            <div className="glass rounded-3xl p-8 md:p-12 text-center animate-pulse-glow">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--zny-violet)]/30 border border-[var(--zny-violet-light)]/20 mb-6">
                <Zap className="w-4 h-4 text-[var(--zny-violet-light)]" />
                <span className="text-xs text-[var(--zny-violet-light)] font-medium">AI-Powered</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-4">
                ZenAI Concierge
              </h2>
              <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto mb-8">
                Describe your gifting needs in natural language — our AI generates custom hamper proposals with pricing in seconds.
              </p>
              <div className="glass rounded-xl p-3 max-w-2xl mx-auto flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-[var(--zny-gold)] shrink-0" />
                <p className="text-sm text-[var(--zny-text-muted)] italic flex-1 text-left">
                  Try: &quot;I need 100 executive hampers for a tech summit in Dubai, $120/box, luxury &amp; eco theme.&quot;
                </p>
                <button className="px-4 py-2 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-lg shrink-0">
                  Generate
                </button>
              </div>
            </div>
          </ScaleIn>
        </Container>
      </section>

      {/* Top Curations Bento Grid */}
      <section className="py-20">
        <Container>
          <FadeUp>
            <SectionHeading
              title="Curated Excellence"
              subtitle="Explore our top-rated corporate gift categories, each designed to make lasting impressions."
            />
          </FadeUp>
          <AnimatedContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {bentoItems.map((item) => (
              <AnimatedItem key={item.href + item.title}>
                <BentoCard {...item} />
              </AnimatedItem>
            ))}
          </AnimatedContainer>
        </Container>
      </section>

      {/* Brand Story Split Section */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <SlideInLeft>
              <div>
                <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-6 leading-tight">
                  Where Bespoke Luxury Meets{" "}
                  <span className="text-gold-gradient">Ethical Craftsmanship</span>
                </h2>
                <p className="text-[var(--zny-text-muted)] leading-relaxed mb-6">
                  Every Zen N Youniq creation is hand-curated by artisan partners across India — from Mysore&apos;s sandalwood soaps to Kashmir&apos;s organic saffron. We combine traditional craftsmanship with modern laser-engraving technology.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: <Shield className="w-5 h-5" />, title: "Zero Defects", desc: "Premium quality guarantee" },
                    { icon: <Zap className="w-5 h-5" />, title: "Laser Engraving", desc: "Real-time 3D preview" },
                    { icon: <Heart className="w-5 h-5" />, title: "Artisan Sourced", desc: "Empowering local vendors" },
                    { icon: <Star className="w-5 h-5" />, title: "Unboxing Joy", desc: "Scent, texture & sequence" },
                  ].map((pillar) => (
                    <div key={pillar.title} className="glass rounded-xl p-4">
                      <div className="text-[var(--zny-gold)] mb-2">{pillar.icon}</div>
                      <div className="font-display text-sm text-[var(--zny-silk)] mb-1">{pillar.title}</div>
                      <div className="text-xs text-[var(--zny-text-muted)]">{pillar.desc}</div>
                    </div>
                  ))}
                </div>
                <a
                  href="/about"
                  className="inline-flex items-center gap-2 text-[var(--zny-gold)] font-semibold text-sm hover:gap-3 transition-all duration-300"
                >
                  Read Our Story <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </SlideInLeft>
            <SlideInRight>
              <div className="relative rounded-3xl overflow-hidden aspect-square bg-gradient-to-br from-[var(--zny-violet)]/30 to-[var(--zny-indigo)] flex items-center justify-center border border-[var(--zny-gold)]/20 shadow-2xl">
                <div className="text-center p-8">
                  <div className="w-20 h-20 rounded-3xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/30 flex items-center justify-center text-[var(--zny-gold)] mx-auto mb-4 shadow-inner">
                    <Gift className="w-10 h-10" />
                  </div>
                  <p className="font-display text-lg text-gold-gradient">Handcrafted with care</p>
                </div>
              </div>
            </SlideInRight>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <Container>
          <FadeUp>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[var(--zny-violet)] to-[var(--zny-indigo)] border border-white/5 p-12 md:p-16 text-center">
              <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-4">
                Ready to Elevate Your Corporate Gifting?
              </h2>
              <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-8">
                Get a custom proposal in under 60 seconds. Our AI concierge handles everything from selection to branded packaging.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300"
                >
                  Start Your RFQ
                </a>
                <a
                  href="/portfolio"
                  className="px-8 py-4 glass text-[var(--zny-silk)] font-semibold rounded-full hover:border-[var(--zny-gold)]/30 transition-all duration-300"
                >
                  View Portfolio
                </a>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
