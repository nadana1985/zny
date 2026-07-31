import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { Home, ArrowRight, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            {/* Gold gradient 404 */}
            <div className="mb-8">
              <span className="font-display text-[120px] md:text-[180px] leading-none text-gold-gradient opacity-20 select-none">
                404
              </span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-[var(--zny-silk)] mb-4 -mt-16 md:-mt-24 relative z-10">
              Page Not Found
            </h1>

            <p className="text-[var(--zny-text-muted)] text-lg max-w-md mx-auto mb-10 leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
              Let&apos;s get you back to discovering exquisite gifts.
            </p>

            {/* Search suggestion */}
            <div className="glass rounded-2xl p-4 max-w-md mx-auto mb-8 flex items-center gap-3">
              <Search className="w-5 h-5 text-[var(--zny-text-muted)] shrink-0" />
              <p className="text-sm text-[var(--zny-text-muted)] text-left flex-1">
                Try searching for <span className="text-[var(--zny-gold)]">eco-friendly gifts</span>, <span className="text-[var(--zny-gold)]">corporate hampers</span>, or <span className="text-[var(--zny-gold)]">wedding curations</span>.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300"
              >
                <Home className="w-5 h-5" />
                Go Home
              </Link>
              <Link
                href="/our-curations"
                className="inline-flex items-center gap-2 px-8 py-4 glass text-[var(--zny-silk)] font-semibold rounded-full hover:border-[var(--zny-gold)]/30 transition-all duration-300"
              >
                Explore Curations
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
