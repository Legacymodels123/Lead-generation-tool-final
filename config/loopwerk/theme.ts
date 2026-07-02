export const loopwerkTheme = {
  colors: {
    baseDark: "#1E2A26",
    primary: "#5F7161",
    accent: "#C46F4A",
    background: "#F6F4EF",
    card: "#E5DFD3",
    success: "#3E7C4F",
    textOnDark: "#F6F4EF",
    textMuted: "#5A6560",
    border: "#D4CEC4",
  },
  radius: {
    sm: "8px",
    md: "10px",
    lg: "12px",
  },
  typography: {
    fontSans: "var(--font-inter)",
    fontHandwritten: "var(--font-caveat)",
  },
  spacing: {
    sectionY: "5rem",
    containerMax: "72rem",
  },
} as const;

export type LoopwerkTheme = typeof loopwerkTheme;

export function themeToCssVars(theme: LoopwerkTheme = loopwerkTheme): Record<string, string> {
  return {
    "--lw-base-dark": theme.colors.baseDark,
    "--lw-primary": theme.colors.primary,
    "--lw-accent": theme.colors.accent,
    "--lw-background": theme.colors.background,
    "--lw-card": theme.colors.card,
    "--lw-success": theme.colors.success,
    "--lw-text-on-dark": theme.colors.textOnDark,
    "--lw-text-muted": theme.colors.textMuted,
    "--lw-border": theme.colors.border,
    "--lw-radius-sm": theme.radius.sm,
    "--lw-radius-md": theme.radius.md,
    "--lw-radius-lg": theme.radius.lg,
  };
}
