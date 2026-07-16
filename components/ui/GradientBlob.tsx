import { cn } from "@/lib/utils";

interface GradientBlobProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: "brand" | "light" | "white";
  position?: React.CSSProperties;
}

export function GradientBlob({
  className,
  size = "md",
  color = "brand",
  position,
}: GradientBlobProps) {
  const sizeMap = {
    sm: "w-48 h-48",
    md: "w-72 h-72",
    lg: "w-96 h-96",
  };

  const colorMap = {
    brand: "rgba(178, 139, 83, 0.5)",
    light: "rgba(212, 165, 116, 0.5)",
    white: "rgba(255, 255, 255, 0.4)",
  };

  return (
    <div
      className={cn(
        "absolute rounded-full blur-3xl pointer-events-none animate-blob",
        sizeMap[size],
        className
      )}
      style={{
        background: `radial-gradient(circle at 30% 30%, ${colorMap[color]}, transparent 70%)`,
        ...position,
      }}
    />
  );
}
