import type { Metadata } from "next";
import { loopwerkCopy, loopwerkSettings } from "@/config/loopwerk";
import { Section } from "@/components/loopwerk/Section";
import { SiteButton } from "@/components/loopwerk/SiteButton";

const { contact } = loopwerkCopy;
const { contact: contactInfo } = loopwerkSettings;

export const metadata: Metadata = {
  title: contact.meta.title,
  description: contact.meta.description,
};

export default function ContactPage() {
  return (
    <>
      <Section className="pt-16 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold">{contact.hero.title}</h1>
          <p className="mt-4 text-lg text-[var(--lw-text-muted)]">{contact.hero.subtitle}</p>
        </div>
      </Section>

      <Section variant="card">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">{contact.form.title}</h2>
            <p className="mt-3 text-[var(--lw-text-muted)]">{contact.form.description}</p>

            <form className="mt-8 space-y-5" action="#" method="post">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  {contact.form.fields.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-[var(--lw-radius-md)] border border-[var(--lw-border)] bg-[var(--lw-background)] px-4 py-3 text-[var(--lw-base-dark)] outline-none focus:border-[var(--lw-primary)]"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                  {contact.form.fields.phone}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-[var(--lw-radius-md)] border border-[var(--lw-border)] bg-[var(--lw-background)] px-4 py-3 text-[var(--lw-base-dark)] outline-none focus:border-[var(--lw-primary)]"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  {contact.form.fields.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-[var(--lw-radius-md)] border border-[var(--lw-border)] bg-[var(--lw-background)] px-4 py-3 text-[var(--lw-base-dark)] outline-none focus:border-[var(--lw-primary)]"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  {contact.form.fields.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full rounded-[var(--lw-radius-md)] border border-[var(--lw-border)] bg-[var(--lw-background)] px-4 py-3 text-[var(--lw-base-dark)] outline-none focus:border-[var(--lw-primary)]"
                />
              </div>
              <SiteButton type="submit" variant="cta">
                {contact.form.submit}
              </SiteButton>
              <p className="text-sm text-[var(--lw-text-muted)]">{contact.form.note}</p>
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">{contact.direct.title}</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-sm font-medium text-[var(--lw-text-muted)]">
                  {contact.direct.phoneLabel}
                </dt>
                <dd className="mt-1 text-lg">
                  <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-[var(--lw-text-muted)]">
                  {contact.direct.emailLabel}
                </dt>
                <dd className="mt-1 text-lg">
                  <a href={contactInfo.emailHref}>{contactInfo.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-[var(--lw-text-muted)]">
                  {contact.direct.addressLabel}
                </dt>
                <dd className="mt-1 text-lg">
                  {contactInfo.address.street}
                  <br />
                  {contactInfo.address.postalCode} {contactInfo.address.city}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-[var(--lw-text-muted)]">
                  {contact.direct.hoursLabel}
                </dt>
                <dd className="mt-1 text-lg">{contact.direct.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
