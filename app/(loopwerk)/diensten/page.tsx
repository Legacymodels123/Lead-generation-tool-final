import type { Metadata } from "next";
import { loopwerkCopy } from "@/config/loopwerk";
import { HandwrittenAccent } from "@/components/loopwerk/HandwrittenAccent";
import { Section } from "@/components/loopwerk/Section";
import { SiteButton } from "@/components/loopwerk/SiteButton";

const { diensten } = loopwerkCopy;

export const metadata: Metadata = {
  title: diensten.meta.title,
  description: diensten.meta.description,
};

export default function DienstenPage() {
  return (
    <>
      <Section className="pt-16 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold">{diensten.hero.title}</h1>
          <p className="mt-4 text-lg text-[var(--lw-text-muted)]">{diensten.hero.subtitle}</p>
        </div>
      </Section>

      <Section variant="card">
        <div className="space-y-6">
          {diensten.items.map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--lw-radius-lg)] border border-[var(--lw-border)] bg-[var(--lw-background)] p-8"
            >
              <h2 className="text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 max-w-3xl text-[var(--lw-text-muted)]">{item.description}</p>
              <p className="mt-4 text-sm font-medium text-[var(--lw-primary)]">{item.priceHint}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold">{diensten.cta.title}</h2>
          <p className="mt-4 text-[var(--lw-text-muted)]">{diensten.cta.description}</p>
          <p className="mt-3">
            <HandwrittenAccent>{diensten.cta.handwrittenAccent}</HandwrittenAccent>
          </p>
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
