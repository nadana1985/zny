import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--zny-container-max)] px-[var(--zny-container-padding)]",
        className
      )}
    >
      {children}
    </div>
  );
}
