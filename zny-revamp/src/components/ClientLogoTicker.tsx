"use client";

export default function ClientLogoTicker() {
  const logos = ["KBL", "Temenos", "KLA+", "NEFA Saving Resources", "Infosys", "Wipro", "TCS", "HCL"];

  return (
    <section className="py-12 border-y border-white/5 overflow-hidden relative bg-black/20">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[var(--zny-gold)] drop-shadow-[0_0_12px_rgba(230,197,135,0.3)]">
          Trusted by leading enterprises
        </p>
      </div>
      <div className="relative">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap" style={{ willChange: 'transform' }}>
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-3 glass px-5 py-2.5 rounded-2xl border border-white/10 text-[var(--zny-silk)] hover:text-[var(--zny-gold)] hover:border-[var(--zny-gold)]/40 hover:shadow-lg hover:shadow-[var(--zny-gold)]/10 transition-all duration-300 shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/30 flex items-center justify-center text-[var(--zny-gold)] font-bold font-display text-sm">
                {logo[0]}
              </div>
              <span className="font-display text-base tracking-wide font-medium">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
