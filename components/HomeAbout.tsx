import Image from "next/image";
import SectionHeader from "./SectionHeader";
import AnimatedSection from "./AnimatedSection";
import StatsBand from "./StatsBand";
import { Button } from "./Button";
import { homeAbout } from "@/data/siteData";

export default function HomeAbout() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <SectionHeader eyebrow={homeAbout.eyebrow} title={homeAbout.title} />
          <div className="mt-6 space-y-4">
            {homeAbout.body.map((p) => (
              <AnimatedSection key={p} delay={0.05}>
                <p className="body-text">{p}</p>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.15} className="mt-8">
            <Button href={homeAbout.cta.href} size="lg" arrow>
              {homeAbout.cta.label}
            </Button>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.1}>
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-cream p-5 shadow-soft sm:p-8">
            <Image
              src={homeAbout.image}
              alt={homeAbout.alt}
              width={734}
              height={814}
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="mx-auto h-auto w-full max-w-md rounded-2xl"
            />
          </div>
        </AnimatedSection>
      </div>

      <div className="container-x mt-16">
        <StatsBand />
      </div>
    </section>
  );
}
