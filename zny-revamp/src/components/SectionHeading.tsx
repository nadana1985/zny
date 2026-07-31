import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight text-gold-gradient mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[var(--zny-text-muted)] text-base md:text-lg max-w-2xl leading-relaxed mt-4 mx-auto">
          {subtitle}
        </p>
      )}
      <div className="section-divider mt-6" />
    </div>
  );
}
