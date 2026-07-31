"use client";

import { useParams } from "next/navigation";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { Gift, Check, ExternalLink } from "lucide-react";

/**
 * Zen Choice Link — Recipient Unboxing Portal
 * Accessed via /recipient/claim/[token]
 * The recipient sees a personalized unboxing experience
 */
export default function RecipientClaimPage() {
  const params = useParams();
  const token = params?.token as string;

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-[var(--zny-gold)] to-[var(--zny-gold-dark)] flex items-center justify-center animate-pulse-glow">
              <Gift className="w-10 h-10 text-[var(--zny-obsidian)]" />
            </div>
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl text-[var(--zny-silk)] mb-4">
              You&apos;ve Received a{" "}
              <span className="text-gold-gradient">Gift</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg mb-12">
              A special someone has curated a bespoke luxury gift just for you.
            </p>

            {/* Unboxing Portal Card */}
            <div className="glass rounded-3xl p-8 md:p-12 text-left">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[var(--zny-gold)]/10 flex items-center justify-center">
                  <span className="text-lg"></span>
                </div>
                <div>
                  <h2 className="font-display text-lg text-[var(--zny-silk)]">Your Gift Awaits</h2>
                  <p className="text-xs text-[var(--zny-text-muted)]">Token: {token ? token.slice(0, 12) + "..." : "—"}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
                  <Check className="w-4 h-4 text-[var(--zny-gold)]" />
                  <span>Personalized gift message from the sender</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
                  <Check className="w-4 h-4 text-[var(--zny-gold)]" />
                  <span>360° interactive product preview</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[var(--zny-text-secondary)]">
                  <Check className="w-4 h-4 text-[var(--zny-gold)]" />
                  <span>One-click shipping confirmation</span>
                </div>
              </div>

              <div className="glass-lavender rounded-2xl p-6 mb-6">
                <p className="text-sm text-[var(--zny-obsidian)] italic leading-relaxed">
                  &ldquo;Wishing you a wonderful celebration! This gift was handpicked to bring a smile to your face.&rdquo;
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-xl hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
                  <Gift className="w-5 h-5" />
                  Start Unboxing
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 glass text-[var(--zny-silk)] font-semibold rounded-xl hover:border-[var(--zny-gold)]/30 transition-all duration-300">
                  <ExternalLink className="w-4 h-4" />
                  View Gift Details
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
