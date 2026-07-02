import type { Metadata } from "next";
import { loopwerkCopy } from "@/config/loopwerk";
import { HandwrittenAccent } from "@/components/loopwerk/HandwrittenAccent";
import { LoopMotif } from "@/components/loopwerk/LoopMotif";
import { Section } from "@/components/loopwerk/Section";
import { SiteButton } from "@/components/loopwerk/SiteButton";

const { home } = loopwerkCopy;

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
};

export default function HomePage() {
  return (
    <>
      <Section className="pt-20 md:pt-28">
        <div className="max-w-3xl">
          <LoopMotif className="mb-6 h-10 w-10" />
          <h1 className="text-4xl font-semibold md:text-5xl">{home.hero.title}</h1>
          <p className="mt-6 text-lg text-[var(--lw-text-muted)]">{home.hero.subtitle}</p>
          <p className="mt-4">
            <HandwrittenAccent>{home.hero.handwrittenAccent}</HandwrittenAccent>
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <SiteButton href="/contact" variant="cta">
              {home.hero.ctaPrimary}
            </SiteButton>
            <SiteButton href="/diensten" variant="secondary">
              {home.hero.ctaSecondary}
            </SiteButton>
          </div>
        </div>
      </Section>

      <Section variant="card">
        <h2 className="mb-10 text-3xl font-semibold">{home.services.title}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {home.services.items.map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--lw-radius-lg)] border border-[var(--lw-border)] bg-[var(--lw-background)] p-6"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-[var(--lw-text-muted)]">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="mb-10 text-3xl font-semibold">{home.proof.title}</h2>
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {home.proof.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-3xl font-semibold text-[var(--lw-primary)] md:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm text-[var(--lw-text-muted)]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section variant="dark">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-[var(--lw-text-on-dark)]">{home.cta.title}</h2>
          <p className="mt-4 text-[var(--lw-text-on-dark)]/80">{home.cta.description}</p>
          <div className="mt-8">
            <SiteButton href="/contact" variant="cta">
              {loopwerkCopy.common.ctaContact}
            </SiteButton>
          </div>
        </div>
      </Section>
    </>
  );
}
