import { cn } from "@/lib/utils";

interface GlowOrbProps {
  size?: number;
  className?: string;
  color?: string;
  opacity?: number;
}

export function GlowOrb({
  size = 400,
  className,
  color = "var(--accent)",
  opacity = 0.25,
}: GlowOrbProps) {
  return (
    <div
      className={cn("pointer-events-none absolute rounded-full blur-[120px]", className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity,
      }}
    />
  );
}
