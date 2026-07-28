import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import SafeImage from "@/components/SafeImage";
import FinalCTA from "@/components/FinalCTA";
import { csr } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Corporate Social Responsibility",
  description:
    "People first — Jupiter Research Services partners with organizations to deliver food, medicines and primary healthcare support for communities with unmet needs.",
  alternates: { canonical: "/csr" },
};

export default function CsrPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="Corporate Social Responsibility"
        intro="Dedicated to making the world a better, more harmonized and healthier place — alongside our employees, associates and partners."
      />

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection>
            <div className="overflow-hidden rounded-[28px] border border-line shadow-soft">
              <SafeImage
                src={csr.image}
                alt={csr.alt}
                variant="home"
                fill
                className="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimatedSection>
          <div>
            <span className="label-eyebrow">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              {csr.title}
            </span>
            <div className="mt-5 space-y-4">
              {csr.body.map((p) => (
                <p key={p} className="body-text">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <AnimatedSection delay={0.1} className="container-x mt-16">
          <blockquote className="rounded-[28px] border border-line bg-cream px-8 py-12 text-center">
            <p className="heading-serif text-[clamp(1.6rem,3.5vw,2.6rem)]">
              “{csr.quote}”
            </p>
          </blockquote>
        </AnimatedSection>
      </section>

      <FinalCTA />
    </>
  );
}
