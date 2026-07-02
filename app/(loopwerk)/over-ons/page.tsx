import type { Metadata } from "next";
import { loopwerkCopy } from "@/config/loopwerk";
import { HandwrittenAccent } from "@/components/loopwerk/HandwrittenAccent";
import { Section } from "@/components/loopwerk/Section";
import { SiteButton } from "@/components/loopwerk/SiteButton";

const { overOns } = loopwerkCopy;

export const metadata: Metadata = {
  title: overOns.meta.title,
  description: overOns.meta.description,
};

export default function OverOnsPage() {
  return (
    <>
      <Section className="pt-16 md:pt-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold">{overOns.hero.title}</h1>
          <p className="mt-4 text-lg text-[var(--lw-text-muted)]">{overOns.hero.subtitle}</p>
        </div>
      </Section>

      <Section variant="card">
        <div className="max-w-3xl space-y-5 text-lg text-[var(--lw-text-muted)]">
          {overOns.story.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="mb-10 text-3xl font-semibold">{overOns.values.title}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {overOns.values.items.map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--lw-radius-lg)] border border-[var(--lw-border)] p-6"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-[var(--lw-text-muted)]">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section variant="dark">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-[var(--lw-text-on-dark)]">{overOns.cta.title}</h2>
          <p className="mt-4 text-[var(--lw-text-on-dark)]/80">{overOns.cta.description}</p>
          <p className="mt-3">
            <HandwrittenAccent className="text-[var(--lw-accent)]">
              {overOns.cta.handwrittenAccent}
            </HandwrittenAccent>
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
