import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { ChevronDown, Clock, Truck, Shield, RefreshCw, Snowflake } from "lucide-react";

const leadTimes = [
  { type: "Express Local (Chennai)", days: "3 Days", price: "+15%", icon: <Truck className="w-4 h-4" /> },
  { type: "Standard Pan-India", days: "10 Days", price: "Included", icon: <Truck className="w-4 h-4" /> },
  { type: "Custom Import Orders", days: "21 Days", price: "Included", icon: <Truck className="w-4 h-4" /> },
  { type: "Large Volume (5000+)", days: "15 Days", price: "Included", icon: <Truck className="w-4 h-4" /> },
];

const faqSections = [
  {
    title: "Custom Branding Approvals",
    content: "All custom branding designs (laser engraving, foil stamping, screen prints) require written approval before production begins. Digital mockups are provided within 24 hours of logo submission. Physical samples are available for orders above 500 units at a nominal fee of ₹500.",
  },
  {
    title: "Sample Orders",
    content: "We offer single-unit samples for most products at actual cost plus shipping. For custom-branded samples, a one-time setup fee of ₹500 applies. Sample orders are dispatched within 3-5 business days. Sample costs are credited against bulk orders of 100+ units.",
  },
  {
    title: "Defect Replacement Guarantee",
    content: "We guarantee zero-defect quality on all products. Any items found defective within 7 days of delivery will be replaced free of charge. For bulk orders, we include a 3% overage at no additional cost to account for any transit damage.",
  },
  {
    title: "Temperature-Controlled Food Shipping",
    content: "All perishable food items (chocolates, fresh sweets, dairy-based treats) are shipped in insulated packaging with gel packs. Summer shipping (April-June) uses dry ice for items requiring temperature control below 25°C. FSSAI certified storage and handling throughout.",
  },
  {
    title: "MOQ (Minimum Order Quantity)",
    content: "Standard MOQ is 50 units per product. For custom-branded items, MOQ varies: apparel (25 units), tech items (50 units), gourmet (100 units), packaging (100 units). Contact us for special volume arrangements.",
  },
  {
    title: "Payment Terms",
    content: "50% advance upon order confirmation, 50% before dispatch. For orders above ₹5,00,000, we offer Net-30 payment terms with approved credit. UPI, NEFT, RTGS, and credit cards accepted.",
  },
];

export const metadata: Metadata = {
  title: "Policies & FAQ | Zen N Youniq",
  description:
    "MOQs, lead times, shipping guarantees, sample orders, defect replacement, and payment terms for corporate gifting orders.",
  openGraph: {
    title: "Enterprise Procurement Policies | Zen N Youniq",
    description:
      "Transparent policies — lead times, shipping, quality guarantees, and FAQ.",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Transparent Enterprise{" "}
              <span className="text-gold-gradient">Procurement Policies</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg max-w-xl mx-auto">
              MOQs, lead times, shipping guarantees, and quality commitments — all in one place.
            </p>
          </div>
        </Container>
      </section>

      {/* Lead Time Table */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Lead Time & Delivery" subtitle="Choose the shipping speed that matches your timeline." />
          <div className="max-w-3xl mx-auto">
            <div className="glass rounded-2xl overflow-hidden">
              <div className="grid grid-cols-3 gap-4 px-6 py-3 border-b border-white/5 text-xs uppercase tracking-wider text-[var(--zny-text-muted)]">
                <span>Shipping Type</span>
                <span className="text-center">Lead Time</span>
                <span className="text-right">Pricing</span>
              </div>
              {leadTimes.map((lt) => (
                <div key={lt.type} className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-[var(--zny-gold)]">{lt.icon}</span>
                    <span className="text-sm text-[var(--zny-silk)]">{lt.type}</span>
                  </div>
                  <div className="text-center">
                    <span className="font-mono-data text-sm text-gold-gradient">{lt.days}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-[var(--zny-text-muted)]">{lt.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Policies & FAQ" subtitle="Everything you need to know about ordering with Zen N Youniq." />
          <div className="max-w-3xl mx-auto space-y-4">
            {faqSections.map((faq, i) => (
              <div key={faq.title} className="glass rounded-xl overflow-hidden">
                <details className="group">
                  <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-[var(--zny-gold)]">
                        {i === 0 && <Shield className="w-5 h-5" />}
                        {i === 1 && <RefreshCw className="w-5 h-5" />}
                        {i === 2 && <Shield className="w-5 h-5" />}
                        {i === 3 && <Snowflake className="w-5 h-5" />}
                        {i === 4 && <Clock className="w-5 h-5" />}
                        {i === 5 && <Truck className="w-5 h-5" />}
                      </span>
                      <span className="font-display text-base text-[var(--zny-silk)] group-open:text-[var(--zny-gold)] transition-colors">{faq.title}</span>
                    </div>
                    <ChevronDown className="w-5 h-5 text-[var(--zny-text-muted)] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-6 pb-5 text-sm text-[var(--zny-text-muted)] leading-relaxed">
                    {faq.content}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-3xl md:text-4xl text-[var(--zny-silk)] mb-4">
              Ready to Place an Order?
            </h2>
            <p className="text-[var(--zny-text-muted)] max-w-xl mx-auto mb-8">
              Our team is ready to help you create the perfect corporate gifting experience.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
              Get Started
            </a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
