"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ShoppingBag, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Our Curations", href: "/our-curations" },
  { label: "Eco-Friendly", href: "/eco-friendly" },
  { label: "Electronics", href: "/electronics" },
  { label: "Accessories", href: "/accessories" },
  { label: "Clothing", href: "/clothing" },
  { label: "Self-Care", href: "/self-care-1" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audience, setAudience] = useState<"b2b" | "personal">("b2b");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Focus trap for mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      const timer = setTimeout(() => {
        const closeBtn = drawerRef.current?.querySelector('button');
        closeBtn?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
      return () => { clearTimeout(timer); document.body.style.overflow = ''; };
    } else {
      previousFocusRef.current?.focus();
    }
  }, [mobileOpen]);

  const handleDrawerKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { setMobileOpen(false); return; }
    if (e.key !== 'Tab' || !drawerRef.current) return;
    const focusables = drawerRef.current.querySelectorAll<HTMLElement>('a[href], button, input, [tabindex]:not([tabindex="-1"])');
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "glass-strong shadow-lg shadow-black/20"
            : "bg-transparent"
        )}
      >
        {/* Top Bar — Audience Toggle */}
        <div className="border-b border-white/5">
          <div className="mx-auto max-w-[var(--zny-container-max)] px-[var(--zny-container-padding)] flex items-center justify-between h-8">
            <div className="flex items-center gap-1 text-xs">
              <button
                onClick={() => setAudience("b2b")}
                className={cn(
                  "px-3 py-1 rounded-full transition-all duration-300 font-medium",
                  audience === "b2b"
                    ? "bg-[var(--zny-gold)] text-[var(--zny-obsidian)]"
                    : "text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)]"
                )}
              >
                B2B Corporate Gifting
              </button>
              <button
                onClick={() => setAudience("personal")}
                className={cn(
                  "px-3 py-1 rounded-full transition-all duration-300 font-medium",
                  audience === "personal"
                    ? "bg-[var(--zny-gold)] text-[var(--zny-obsidian)]"
                    : "text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)]"
                )}
              >
                Personal & Wedding
              </button>
            </div>
            <div className="hidden md:flex items-center gap-4 text-xs text-[var(--zny-text-muted)]">
              <button
                onClick={() => setCurrency(c => c === "INR" ? "USD" : "INR")}
                className="px-2.5 py-0.5 rounded-full border border-white/10 glass hover:border-[var(--zny-gold)]/40 hover:text-[var(--zny-gold)] transition-all font-mono-data"
              >
                {currency === "INR" ? "INR (₹)" : "USD ($)"}
              </button>
              <span>•</span>
              <a href="tel:+919600044499" className="flex items-center gap-1 hover:text-[var(--zny-gold)] transition-colors">
                <Phone className="w-3 h-3" />
                +91-9600044499
              </a>
            </div>
          </div>
        </div>

          {/* Main Nav */}
          <div className="mx-auto max-w-[var(--zny-container-max)] px-[var(--zny-container-padding)] flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full border border-[var(--zny-gold)]/30 flex items-center justify-center group-hover:border-[var(--zny-gold)] transition-colors">
                <span className="text-gold-gradient font-display text-sm font-bold">Z</span>
              </div>
              <span className="font-display text-lg tracking-wide text-gold-gradient hidden sm:block">
                Zen N Youniq
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3 py-2 text-sm transition-all duration-300 relative",
                      isActive
                        ? "text-[var(--zny-gold)] font-medium border-b-2 border-[var(--zny-gold)]"
                        : "text-[var(--zny-text-secondary)] hover:text-[var(--zny-gold)] gold-underline"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)] transition-colors" aria-label="Search">
                <Search className="w-5 h-5" />
              </button>
              <Link
                href={audience === "personal" ? "/contact?purpose=wedding" : "/contact"}
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-[var(--zny-gold)]/20 transition-all duration-300 shrink-0"
              >
                {audience === "personal" ? "Curate Wedding Box" : "Get Custom Quote"}
              </Link>
            <button
              className="lg:hidden p-2 text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          mobileOpen ? "visible" : "invisible"
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onKeyDown={handleDrawerKeyDown}
          className={cn(
            "absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-[var(--zny-indigo)] border-l border-white/5 transition-transform duration-500 ease-[var(--zny-ease-spring)]",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="font-display text-lg text-gold-gradient">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-[var(--zny-text-muted)] hover:text-[var(--zny-gold)]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium",
                      isActive
                        ? "bg-[var(--zny-gold)]/10 text-[var(--zny-gold)] border-l-2 border-[var(--zny-gold)]"
                        : "text-[var(--zny-text-secondary)] hover:text-[var(--zny-gold)] hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-full"
              >
                <ShoppingBag className="w-4 h-4" />
                Get Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
