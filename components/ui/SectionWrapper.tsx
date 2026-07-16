import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
}

export function SectionWrapper({
  id,
  kicker,
  title,
  subtitle,
  children,
  className,
  centered = true,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("py-20 md:py-28 px-5", className)}>
      <div className="mx-auto max-w-6xl">
        <div
          className={cn(
            "flex flex-col gap-3 mb-12 md:mb-16 max-w-2xl",
            centered && "items-center text-center mx-auto"
          )}
        >
          {kicker && (
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              {kicker}
            </span>
          )}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 text-balance">
            {title}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-gradient-to-r from-brand to-brand-light mx-auto" />
          {subtitle && (
            <p className="text-sm md:text-base font-medium text-gray-600 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
