"use client";

import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { RefreshCw, Home, ArrowRight, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-20 flex items-center justify-center min-h-[60vh]">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            {/* Warning icon */}
            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-8">
              <AlertTriangle className="w-10 h-10 text-red-400" />
            </div>

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-[var(--zny-silk)] mb-4">
              Something Went Wrong
            </h1>

            <p className="text-[var(--zny-text-muted)] text-lg max-w-md mx-auto mb-10 leading-relaxed">
              An unexpected error occurred while loading this page.
              Our team has been notified and is working on a fix.
            </p>

            {/* Error details (dev only) */}
            {error.digest && (
              <div className="glass rounded-xl p-4 max-w-md mx-auto mb-8 text-left">
                <p className="text-xs text-[var(--zny-text-muted)] font-mono-data">
                  Error ID: {error.digest}
                </p>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => reset()}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300"
              >
                <RefreshCw className="w-5 h-5" />
                Try Again
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 glass text-[var(--zny-silk)] font-semibold rounded-full hover:border-[var(--zny-gold)]/30 transition-all duration-300"
              >
                <Home className="w-5 h-5" />
                Go Home
              </Link>
            </div>

            {/* Support link */}
            <p className="text-sm text-[var(--zny-text-muted)] mt-8">
              Need help?{" "}
              <Link href="/contact" className="text-[var(--zny-gold)] hover:underline">
                Contact our team
              </Link>{" "}
              or call{" "}
              <a href="tel:+919600044499" className="text-[var(--zny-gold)] hover:underline">
                +91-9600044499
              </a>
            </p>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
