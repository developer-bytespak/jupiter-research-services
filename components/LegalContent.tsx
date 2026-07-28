import PageHero from "./PageHero";
import AnimatedSection from "./AnimatedSection";
import type { LegalPage } from "@/data/siteData";

export default function LegalContent({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={page.title}
        intro={page.effective}
      />
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x max-w-3xl">
          <article className="space-y-10">
            {page.sections.map((section, i) => (
              <AnimatedSection key={section.heading ?? i} delay={0.02}>
                <div>
                  {section.heading && (
                    <h2 className="heading-serif text-[clamp(1.4rem,2.6vw,1.9rem)]">
                      {section.heading}
                    </h2>
                  )}
                  <div className={`space-y-4 ${section.heading ? "mt-4" : ""}`}>
                    {section.body.map((p) => (
                      <p
                        key={p}
                        className="text-[16px] leading-relaxed text-muted"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
