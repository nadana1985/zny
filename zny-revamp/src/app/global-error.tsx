"use client";

import { useEffect } from "react";
import { RefreshCw, Home, AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#0B0914] text-[#FBF9F5] font-sans antialiased">
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Warning icon */}
            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-8">
              <AlertTriangle className="w-10 h-10 text-red-400" />
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Application Error
            </h1>

            <p className="text-gray-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
              A critical error occurred that prevented the application from loading.
              Please try refreshing the page.
            </p>

            {/* Error details (dev only) */}
            {error.digest && (
              <div className="rounded-xl p-4 max-w-md mx-auto mb-8 text-left bg-white/5 border border-white/10">
                <p className="text-xs text-gray-400 font-mono">
                  Error ID: {error.digest}
                </p>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => reset()}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #E6C587, #C9A96E)",
                  color: "#0B0914",
                }}
              >
                <RefreshCw className="w-5 h-5" />
                Try Again
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-white/10 bg-white/5 hover:border-[#E6C587]/30 transition-all duration-300"
              >
                <Home className="w-5 h-5" />
                Go Home
              </a>
            </div>

            {/* Support link */}
            <p className="text-sm text-gray-400 mt-8">
              Need help?{" "}
              <a href="/contact" className="text-[#E6C587] hover:underline">
                Contact our team
              </a>{" "}
              or call{" "}
              <a href="tel:+919600044499" className="text-[#E6C587] hover:underline">
                +91-9600044499
              </a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
