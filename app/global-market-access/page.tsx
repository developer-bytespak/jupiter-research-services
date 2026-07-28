import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import AnimatedSection from "@/components/AnimatedSection";
import SafeImage from "@/components/SafeImage";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/Button";
import { IconCheck } from "@/components/Icons";
import { globalMarketAccess as gma } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Global Market Access",
  description:
    "Managed access, early access and named patient programs — Jupiter Research Services helps pharmaceutical and biotech companies navigate global market access.",
  alternates: { canonical: "/global-market-access" },
};

export default function GlobalMarketAccessPage() {
  return (
    <>
      <PageHero eyebrow="Global Market Access" title={gma.title} intro={gma.intro[0]}>
        <Button href="/contact" size="lg" arrow>
          Discuss a Program
        </Button>
      </PageHero>

      {/* Main image + programs */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <AnimatedSection>
            <div className="overflow-hidden rounded-[28px] border border-line shadow-soft">
              <SafeImage
                src={gma.image}
                alt={gma.alt}
                variant="home"
                fill
                className="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </AnimatedSection>
          <div>
            <h2 className="heading-serif text-[clamp(1.6rem,3vw,2.3rem)]">
              Programs we support
            </h2>
            <ul className="mt-6 grid gap-3">
              {gma.programs.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-white px-5 py-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] font-medium text-forest">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service narrative */}
      <section className="section-lilac py-16 sm:py-24">
        <div className="container-x max-w-3xl">
          <SectionHeader
            eyebrow="Our Service"
            title="How we benefit our customers"
          />
          <div className="mt-6 space-y-4">
            {gma.serviceBody.map((p) => (
              <p key={p} className="body-text">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Managed Access Program lead */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <AnimatedSection>
            <div className="mx-auto max-w-xs overflow-hidden rounded-[28px] border border-line bg-cream shadow-soft">
              <Image
                src={gma.person.image}
                alt={gma.person.alt}
                width={454}
                height={693}
                sizes="(max-width: 1024px) 60vw, 24vw"
                className="h-auto w-full"
              />
            </div>
          </AnimatedSection>
          <div>
            <span className="label-eyebrow">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              Our Managed Access Program
            </span>
            <h2 className="heading-serif mt-4 text-[clamp(1.7rem,3.2vw,2.4rem)]">
              {gma.person.name}
            </h2>
            <p className="body-text mt-5">{gma.person.bio}</p>
          </div>
        </div>
      </section>

      {/* Supply chain */}
      <section className="section-ivory py-16 sm:py-24">
        <div className="container-x">
          <SectionHeader
            eyebrow={gma.supplyChainTitle}
            title={gma.supplyChainLede}
            intro={gma.supplyChainIntro}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {gma.supplyChain.map((item) => (
              <AnimatedSection as="li" key={item} delay={0.03}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white px-5 py-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-forest">
                    {item}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </ul>
          <AnimatedSection delay={0.1}>
            <p className="body-text mt-10 max-w-3xl">{gma.closing}</p>
          </AnimatedSection>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
