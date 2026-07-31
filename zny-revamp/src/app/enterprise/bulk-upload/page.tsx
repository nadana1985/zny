"use client";

import { useState } from "react";
import { AnimatedContainer, AnimatedItem, FadeUp, ScaleIn } from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { Upload, Building2, FileSpreadsheet, Check, ArrowRight } from "lucide-react";

/**
 * Enterprise Bulk Upload Portal
 * For large corporate clients to submit bulk gifting orders
 */
export default function EnterpriseBulkUploadPage() {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <div className="section-divider mb-8" />
            <FadeUp>
<h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--zny-silk)] mb-4">
              Enterprise{" "}
              <span className="text-gold-gradient">Bulk Upload</span>
            </h1>
</FadeUp>
            <p className="text-[var(--zny-text-muted)] text-lg">
              Submit orders for 500+ units with our streamlined enterprise portal.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Upload Zone */}
            <div
              className={`glass rounded-3xl p-12 mb-8 border-2 border-dashed transition-all duration-300 ${
                dragOver
                  ? "border-[var(--zny-gold)] bg-[var(--zny-gold)]/5"
                  : "border-white/10 hover:border-[var(--zny-gold)]/30"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--zny-gold)]/10 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-[var(--zny-gold)]" />
                </div>
                <h3 className="font-display text-xl text-[var(--zny-silk)] mb-2">
                  Upload Recipient List
                </h3>
                <p className="text-sm text-[var(--zny-text-muted)] mb-6">
                  Drag & drop your CSV/Excel file, or click to browse
                </p>
                <label className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold text-sm rounded-full cursor-pointer hover:shadow-lg hover:shadow-[var(--zny-gold)]/20 transition-all duration-300">
                  <FileSpreadsheet className="w-4 h-4" />
                  Choose File
                  <input type="file" className="hidden" accept=".csv,.xlsx,.xls" />
                </label>
              </div>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  step: "01",
                  icon: <FileSpreadsheet className="w-5 h-5" />,
                  title: "Upload CSV",
                  desc: "Upload your recipient list with names, emails, addresses, and gift preferences.",
                },
                {
                  step: "02",
                  icon: <Building2 className="w-5 h-5" />,
                  title: "Configure Gift",
                  desc: "Select gift tier, upload brand assets, and customize packaging for each recipient.",
                },
                {
                  step: "03",
                  icon: <Check className="w-5 h-5" />,
                  title: "Review & Ship",
                  desc: "Preview individualized gifts, approve the order, and we handle global fulfillment.",
                },
              ].map((item) => (
                <div key={item.step} className="glass rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono-data text-xs text-[var(--zny-gold)]">{item.step}</span>
                    <div className="text-[var(--zny-gold)]">{item.icon}</div>
                  </div>
                  <h3 className="font-display text-lg text-[var(--zny-silk)] mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--zny-text-muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[var(--zny-gold)] to-[var(--zny-gold-dark)] text-[var(--zny-obsidian)] font-semibold rounded-full hover:shadow-xl hover:shadow-[var(--zny-gold)]/20 transition-all duration-300"
              >
                Contact Enterprise Team
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
