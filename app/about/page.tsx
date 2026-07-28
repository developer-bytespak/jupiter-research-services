import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import AnimatedSection from "@/components/AnimatedSection";
import SafeImage from "@/components/SafeImage";
import ValuesSection from "@/components/ValuesSection";
import StatsBand from "@/components/StatsBand";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/Button";
import { timeline, visionMission, coreValuesImage } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The Jupiter Research Services story — from comparator sourcing in 2010 to an integrated global clinical trial supply partner across the USA, Europe and India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { vision, mission } = visionMission;

  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="Our story"
        intro="From a pioneer in customized clinical trial supply to an integrated global partner — this is the Jupiter Research Services journey."
      >
        <Button href="/contact" size="lg" arrow>
          Partner With Us
        </Button>
      </PageHero>

      {/* Story timeline */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our Journey"
            title="Milestones that built our expertise"
          />
          <div className="mt-16 space-y-16 lg:space-y-24">
            {timeline.map((entry, i) => (
              <AnimatedSection key={entry.year}>
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                    i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div>
                    <span className="font-serif text-[clamp(3rem,7vw,5rem)] leading-none text-champagne">
                      {entry.year}
                    </span>
                    <h3 className="heading-serif mt-4 text-[clamp(1.4rem,2.6vw,2rem)]">
                      {entry.title}
                    </h3>
                    <p className="body-text mt-4">{entry.body}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {entry.images.map((img, j) => (
                      <div
                        key={img}
                        className={`overflow-hidden rounded-[22px] border border-line shadow-soft ${
                          j === 0 ? "mt-8" : ""
                        }`}
                      >
                        <SafeImage
                          src={img}
                          alt={`${entry.year} — ${entry.title}`}
                          variant="home"
                          fill
                          className="aspect-[3/4]"
                          sizes="(max-width: 1024px) 45vw, 22vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-lilac py-20 sm:py-28">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {[vision, mission].map((vm) => (
            <AnimatedSection key={vm.title}>
              <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white/85 shadow-soft backdrop-blur-sm">
                <div className="relative">
                  <SafeImage
                    src={vm.image}
                    alt={vm.alt}
                    variant="home"
                    fill
                    className="aspect-[16/9]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="p-7 sm:p-9">
                  <h3 className="heading-serif text-[clamp(1.6rem,3vw,2.2rem)]">
                    {vm.title}
                  </h3>
                  <p className="body-text mt-4">{vm.body}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Core values */}
      <ValuesSection />

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <SectionHeader
              eyebrow="What Drives Us"
              title="A team committed to a healthier world"
              intro="Our people, network and philosophy — “Delivering Solutions, Not Just Drugs” — keep clinical trials moving and patients supported."
            />
            <div className="mt-10">
              <StatsBand />
            </div>
          </div>
          <AnimatedSection delay={0.1}>
            <div className="overflow-hidden rounded-[28px] border border-line shadow-soft">
              <SafeImage
                src={coreValuesImage.image}
                alt={coreValuesImage.alt}
                variant="home"
                fill
                className="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
