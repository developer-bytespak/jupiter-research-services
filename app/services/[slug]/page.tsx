import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import RelatedServices from "@/components/RelatedServices";
import FinalCTA from "@/components/FinalCTA";
import { Button } from "@/components/Button";
import { IconCheck } from "@/components/Icons";
import { services, getService } from "@/data/siteData";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Jupiter Research Services`,
      description: service.summary,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const [leadIntro, ...restIntro] = service.intro;

  return (
    <>
      <PageHero eyebrow="What We Do" title={service.title} intro={leadIntro}>
        <Button href="/contact" size="lg" arrow>
          Discuss Your Project
        </Button>
      </PageHero>

      {/* Intro + main image */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-[28px] border border-line shadow-soft">
              <Image
                src={service.image}
                alt={service.alt}
                width={1097}
                height={598}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </AnimatedSection>
          <div className="space-y-5">
            {restIntro.length > 0 ? (
              restIntro.map((p) => (
                <AnimatedSection key={p} delay={0.05}>
                  <p className="body-text">{p}</p>
                </AnimatedSection>
              ))
            ) : (
              <AnimatedSection>
                <p className="body-text">{service.summary}</p>
              </AnimatedSection>
            )}
          </div>
        </div>
      </section>

      {/* Detail sections */}
      <section className="section-lilac py-16 sm:py-24">
        <div className="container-x space-y-12">
          {service.sections.map((section, i) => (
            <AnimatedSection key={section.heading ?? i} delay={0.03}>
              <div className="grid gap-6 rounded-[28px] border border-line bg-white/85 p-7 backdrop-blur-sm sm:p-9 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  {section.heading && (
                    <h2 className="heading-serif text-[clamp(1.5rem,3vw,2.1rem)]">
                      {section.heading}
                    </h2>
                  )}
                  {section.subheading && (
                    <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                      {section.subheading}
                    </p>
                  )}
                </div>
                <div>
                  {section.body?.map((p) => (
                    <p key={p} className="body-text mb-3 last:mb-0">
                      {p}
                    </p>
                  ))}
                  {section.items && (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                            <IconCheck className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-[15px] leading-relaxed text-forest">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <RelatedServices currentSlug={service.slug} />
      <FinalCTA />
    </>
  );
}
