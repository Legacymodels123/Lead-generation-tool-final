import Link from "next/link";
import { loopwerkCopy, loopwerkSettings } from "@/config/loopwerk";
import { LoopMotif } from "./LoopMotif";

export function LoopwerkFooter() {
  const { siteName, contact, navigation } = loopwerkSettings;
  const { footer } = loopwerkCopy;

  return (
    <footer className="bg-[var(--lw-base-dark)] text-[var(--lw-text-on-dark)]">
      <div className="mx-auto max-w-[var(--lw-container-max)] px-6 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <LoopMotif className="h-6 w-6 opacity-70" />
              <span className="text-lg font-semibold">{siteName}</span>
            </div>
            <p className="text-sm text-[var(--lw-text-on-dark)]/70">
              {contact.address.street}
              <br />
              {contact.address.postalCode} {contact.address.city}
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--lw-text-on-dark)]/60">
              Navigatie
            </h2>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--lw-text-on-dark)]/80 hover:text-[var(--lw-text-on-dark)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--lw-text-on-dark)]/60">
              Contact
            </h2>
            <ul className="space-y-2 text-sm text-[var(--lw-text-on-dark)]/80">
              <li>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <a href={contact.emailHref}>{contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-[var(--lw-text-on-dark)]/50 sm:flex-row sm:items-center sm:justify-between">
          <span>{footer.rights}</span>
          <Link href={footer.loginHref} className="hover:text-[var(--lw-text-on-dark)]/80">
            {footer.loginLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
