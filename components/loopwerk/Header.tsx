import Link from "next/link";
import { loopwerkCopy, loopwerkSettings } from "@/config/loopwerk";
import { LoopMotif } from "./LoopMotif";
import { LiveBadge } from "./LiveBadge";
import { SiteButton } from "./SiteButton";

export function LoopwerkHeader() {
  const { siteName, navigation } = loopwerkSettings;

  return (
    <header className="bg-[var(--lw-base-dark)] text-[var(--lw-text-on-dark)]">
      <div className="mx-auto flex max-w-[var(--lw-container-max)] items-center justify-between gap-6 px-6 py-5 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <LoopMotif className="h-7 w-7 text-[var(--lw-primary)] opacity-90" />
          <span className="text-lg font-semibold tracking-tight">{siteName}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Hoofdnavigatie">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--lw-text-on-dark)]/80 transition-colors hover:text-[var(--lw-text-on-dark)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <LiveBadge />
          </div>
          <SiteButton href="/contact" variant="cta" className="!px-4 !py-2 text-sm">
            {loopwerkCopy.common.ctaContact}
          </SiteButton>
        </div>
      </div>

      <nav
        className="flex gap-4 overflow-x-auto border-t border-white/10 px-6 py-3 md:hidden"
        aria-label="Mobiele navigatie"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap text-sm text-[var(--lw-text-on-dark)]/80"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
