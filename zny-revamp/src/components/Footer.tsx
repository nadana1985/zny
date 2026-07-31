import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, Download } from "lucide-react";

const footerLinks = {
  curations: [
    { label: "Our Curations", href: "/our-curations" },
    { label: "Eco-Friendly", href: "/eco-friendly" },
    { label: "Electronics", href: "/electronics" },
    { label: "Accessories", href: "/accessories" },
    { label: "Clothing", href: "/clothing" },
    { label: "Self-Care", href: "/self-care-1" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Terms & Policies", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[var(--zny-indigo)] border-t border-white/5">
      {/* Newsletter Banner */}
      <div className="mx-auto max-w-[var(--zny-container-max)] px-[var(--zny-container-padding)]">
        <div className="py-12 border-b border-white/5">
          <div className="glass-lavender rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl text-gold-gradient mb-2">
                Download 2026 Corporate Gift Guide
              </h3>
              <p className="text-[var(--zny-text-muted)] text-sm max-w-md">
                Get our curated catalog of 500+ premium gift ideas with pricing tiers, MOQs, and customization options.
              </p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-[var(--zny-gold)]/20 transition-all duration-300 shrink-0">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-[var(--zny-container-max)] px-[var(--zny-container-padding)] py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 rounded-full border border-[var(--zny-gold)]/30 flex items-center justify-center group-hover:border-[var(--zny-gold)] transition-colors">
                <span className="text-gold-gradient font-display text-lg font-bold">Z</span>
              </div>
              <span className="font-display text-xl tracking-wide text-gold-gradient">
                Zen N Youniq
              </span>
            </Link>
            <p className="text-[var(--zny-text-muted)] text-sm leading-relaxed mb-6">
              Crafting bespoke luxury gifting experiences for enterprises and personal milestones across India.
            </p>
            <div className="space-y-3 text-sm">
              <a href="tel:+919600044499" className="flex items-center gap-3 text-[var(--zny-text-secondary)] hover:text-[var(--zny-gold)] transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                +91-9600044499
              </a>
              <a href="mailto:info@zny.co.in" className="flex items-center gap-3 text-[var(--zny-text-secondary)] hover:text-[var(--zny-gold)] transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                info@zny.co.in
              </a>
              <div className="flex items-start gap-3 text-[var(--zny-text-secondary)]">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>No. 114 Poonamallee High Road,<br />Chennai - 600084</span>
              </div>
            </div>
          </div>

          {/* Curations Column */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-[var(--zny-gold)] mb-5">
              Curations
            </h4>
            <ul className="space-y-3">
              {footerLinks.curations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-[var(--zny-gold)] mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-[var(--zny-gold)] mb-5">
              Legal
            </h4>
            <ul className="space-y-3 text-sm text-[var(--zny-text-muted)]">
              <li>ZNY Trading LLP</li>
              <li>GST: 33AAGFZ4888R1ZH</li>
              <li>CIN: AAF-4888</li>
              <li className="pt-2 text-xs">
                © 2026 Zen N Youniq. All rights reserved.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--zny-text-muted)]">
          <span>Made with precision in Chennai, India</span>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-[var(--zny-gold)] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--zny-gold)] transition-colors">Terms of Service</Link>
            <Link href="/terms" className="hover:text-[var(--zny-gold)] transition-colors">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
