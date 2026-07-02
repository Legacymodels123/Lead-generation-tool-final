import { cn } from "@/lib/utils";

type SiteButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "cta" | "secondary" | "ghost";
  asChild?: boolean;
  href?: string;
};

export function SiteButton({
  variant = "cta",
  className,
  children,
  href,
  ...props
}: SiteButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-[var(--lw-radius-md)] px-6 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lw-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--lw-background)]";

  const variants = {
    cta: "bg-[var(--lw-accent)] text-[var(--lw-text-on-dark)] hover:bg-[#b36342]",
    secondary:
      "bg-[var(--lw-primary)] text-[var(--lw-text-on-dark)] hover:bg-[#4d5d4f]",
    ghost:
      "bg-transparent text-[var(--lw-base-dark)] underline underline-offset-4 hover:text-[var(--lw-primary)]",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
