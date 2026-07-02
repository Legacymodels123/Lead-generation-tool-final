import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  variant = "default",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "card" | "dark";
  id?: string;
}) {
  const backgrounds = {
    default: "bg-[var(--lw-background)]",
    card: "bg-[var(--lw-card)]",
    dark: "bg-[var(--lw-base-dark)] text-[var(--lw-text-on-dark)]",
  };

  return (
    <section id={id} className={cn("py-16 md:py-20", backgrounds[variant], className)}>
      <div className="mx-auto max-w-[var(--lw-container-max)] px-6 md:px-8">{children}</div>
    </section>
  );
}
