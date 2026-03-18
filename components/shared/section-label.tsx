import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-accent",
        className
      )}
    >
      <span className="inline-block size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}
