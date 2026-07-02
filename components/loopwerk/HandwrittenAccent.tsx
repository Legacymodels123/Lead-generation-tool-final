import { cn } from "@/lib/utils";

export function HandwrittenAccent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-[family-name:var(--font-caveat)] text-2xl text-[var(--lw-accent)] md:text-3xl",
        className
      )}
    >
      {children}
    </span>
  );
}
