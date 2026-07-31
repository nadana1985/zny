import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, Building2, Users, Star, ChevronDown } from "lucide-react";

const caseStudies = [
  { company: "KBL", type: "Annual Tech Summit", employees: "5,000+", items: "Executive Hampers with laser-engraved powerbanks", image: "/images/products/zny_prod_13.png", gradient: "from-[var(--zny-violet)]/40 to-[var(--zny-indigo)]" },
  { company: "Temenos", type: "Festive Diwali", employees: "2,000+", items: "Premium gourmet boxes with branded packaging", image: "/images/products/zny_prod_14.png", gradient: "from-amber-900/30 to-[var(--zny-indigo)]" },
  { company: "KLA+", type: "Client Appreciation", employees: "500+", items: "Luxury self-care kits with custom branding", image: "/images/products/zny_prod_15.jpg", gradient: "from-emerald-900/30 to-[var(--zny-indigo)]" },
  { company: "NEFA Saving Resources", type: "Employee Onboarding", employees: "1,000+", items: "Tech essentials welcome kit with eco packaging", image: "/images/products/zny_prod_16.png", gradient: "from-blue-900/30 to-[var(--zny-indigo)]" },
  { company: "Infosys", type: "Annual Day", employees: "10,000+", items: "Custom apparel + gourmet hampers", image: "/images/products/zny_prod_17.png", gradient: "from-purple-900/30 to-[var(--zny-indigo)]" },
  { company: "Wipro", type: "CSR Initiative", employees: "3,000+", items: "Eco-friendly corporate gift boxes with ESG certificates", image: "/images/products/zny_prod_18.png", gradient: "from-green-900/30 to-[var(--zny-indigo)]" },
];

const filters = [
  { label: "All Projects", active: true },
  { label: "100-500 Employees" },
  { label: "5,000+ Employees" },
  { label: "Tech Summits" },
  { label: "Festive Gifting" },
  { label: "C-Suite Appreciation" },
];

export const metadata: Metadata = {
  title: "Client Portfolio | Zen N Youniq",
  description:
    "Enterprise-grade corporate gifting projects delivered for KBL, Temenos, KLA+, Infosys, and Wipro. 10,000+ orders delivered.",
  openGraph: {
    title: "Corporate Gifting Portfolio | Zen N Youniq",
    description:
      "Trusted by global brands for unforgettable gift experiences.",
  },
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Trusted by Global Brands for{" "}
              <span className="text-gold-gradient">Unforgettable Gift Experiences</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto">
              Enterprise-grade corporate gifting projects delivered with precision and care.
            </p>
          </div>
        </Container>
      </section>

      {/* Filters */}
      <section className="py-8">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {filters.map((f) => (
              <button key={f.label} className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${f.active ? "bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)]" : "glass text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)]"}`}>
                {f.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <div key={cs.company} className={`group rounded-2xl overflow-hidden bg-gradient-to-br ${cs.gradient} border border-white/5 hover:border-[var(--zny-gold)]/20 transition-all duration-500`}>
                <div className="aspect-[16/9] w-full overflow-hidden bg-black/20 relative">
                  <img
                    src={cs.image}
                    alt={cs.company}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs text-[var(--zny-silk)]">
                    {cs.company}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-[var(--zny-gold)]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-[var(--zny-silk)]">{cs.company}</h3>
                      <span className="text-xs text-[var(--zny-text-muted)]">{cs.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1 text-xs text-[var(--zny-text-muted)]">
                      <Users className="w-3 h-3" />
                      {cs.employees} employees
                    </div>
                    <div className="flex items-center gap-1 text-xs text-amber-400">
                      <Star className="w-3 h-3 fill-current" />
                      5.0
                    </div>
                  </div>
                  <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">{cs.items}</p>
                </div>
                <div className="px-6 pb-6">
                  <button className="w-full py-2.5 glass rounded-xl text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] hover:border-[var(--zny-gold)]/20 transition-all duration-300 flex items-center justify-center gap-2">
                    View Case Study
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </button>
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
              Your Brand Next
            </h2>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-8">
              Join our growing list of enterprise clients who trust Zen N Youniq for their corporate gifting.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Start Your Project <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
