"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  title: string;
  description: string;
  href: string;
  span?: "col" | "row" | "full";
  gradient?: string;
  icon?: React.ReactNode;
}

export default function BentoCard({
  title,
  description,
  href,
  span = "col",
  gradient = "from-[var(--zny-violet)]/40 to-[var(--zny-indigo)]",
  icon,
}: BentoCardProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  return (
    <Link href={href} className="block group">
      <div
        className={cn(
          "relative h-full rounded-2xl overflow-hidden transition-all duration-500",
          "bg-gradient-to-br",
          gradient,
          "border border-white/5 hover:border-[var(--zny-gold)]/20",
          span === "row" && "md:col-span-2",
          span === "full" && "md:col-span-3"
        )}
        style={{
          transform: isHovered
            ? `perspective(800px) rotateX(${-mousePos.y * 0.3}deg) rotateY(${mousePos.x * 0.3}deg) scale(1.02)`
            : "perspective(800px) rotateX(0) rotateY(0) scale(1)",
          transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setMousePos({ x: 0, y: 0 });
        }}
      >
        {/* Light gleam effect */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(400px circle at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(230, 197, 135, 0.08), transparent 60%)`,
          }}
        />

        <div className="relative p-6 md:p-8 flex flex-col h-full min-h-[240px]">
          {icon && (
            <div className="w-12 h-12 rounded-xl bg-[var(--zny-gold)]/10 border border-[var(--zny-gold)]/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-[var(--zny-gold)]/40 transition-all duration-300 shadow-inner shrink-0">
              {icon}
            </div>
          )}
          <h3 className="font-display text-xl md:text-2xl text-[var(--zny-silk)] mb-3 group-hover:text-[var(--zny-gold)] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-[var(--zny-text-muted)] text-sm leading-relaxed flex-1">
            {description}
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-[var(--zny-gold)] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span>Explore</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
