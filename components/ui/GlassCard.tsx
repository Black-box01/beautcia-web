import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl p-5",
        "bg-white/70 backdrop-blur-md backdrop-saturate-150",
        "border border-white/30",
        "shadow-sm",
        hover &&
          "transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-brand/20",
        className
      )}
    >
      {children}
    </div>
  );
}
