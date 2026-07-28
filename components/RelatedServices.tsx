import Link from "next/link";
import SectionHeader from "./SectionHeader";
import AnimatedSection from "./AnimatedSection";
import { relatedServices } from "@/data/siteData";
import { serviceIcons, IconShield } from "./Icons";

export default function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const items = relatedServices(currentSlug);
  return (
    <section className="section-ivory py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader eyebrow="Our Other Services" title="Explore more of what we do" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, i) => {
            const Icon = serviceIcons[service.slug] ?? IconShield;
            return (
              <AnimatedSection key={service.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/50 hover:shadow-soft"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-mist">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium text-forest transition-colors group-hover:text-terracotta">
                      {service.title}
                    </span>
                  </span>
                  <svg
                    className="h-4 w-4 text-champagne transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10h11M11 5l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
