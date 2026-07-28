import AnimatedSection from "./AnimatedSection";
import { Button } from "./Button";
import { siteInfo } from "@/data/siteData";
import { IconPhone } from "./Icons";

export default function FinalCTA() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="container-x">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-[36px] bg-forest px-6 py-16 text-center shadow-lift sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/3 rounded-full bg-champagne/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 translate-y-1/3 rounded-full bg-sage/15 blur-[80px]"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="label-eyebrow !text-champagne">
                <span className="h-px w-8 bg-champagne" aria-hidden="true" />
                {siteInfo.tagline}
              </span>
              <h2 className="heading-serif mt-6 text-[clamp(2.15rem,5vw,4rem)] !text-mist">
                Your preferred partner, from clinical to commercial
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-mist/75">
                Talk to Jupiter Research Services about comparator sourcing,
                supply strategy, and a hassle-free global supply chain for your
                clinical trials.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/contact" variant="gold" size="lg" arrow>
                  Talk to Us
                </Button>
                <a
                  href={`tel:${siteInfo.phoneHref}`}
                  className="cta-shine group inline-flex items-center justify-center gap-2 rounded-full border border-mist/25 px-8 py-4 text-base font-medium text-mist transition-all duration-300 hover:border-champagne hover:text-champagne"
                >
                  <IconPhone className="h-5 w-5" />
                  Call {siteInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
