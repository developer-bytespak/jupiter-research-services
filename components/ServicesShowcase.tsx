import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import SafeImage from "./SafeImage";
import { services } from "@/data/siteData";
import { serviceIcons, IconShield } from "./Icons";

export default function ServicesShowcase({
  heading = true,
  className = "",
}: {
  heading?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = serviceIcons[service.slug] ?? IconShield;
          return (
            <AnimatedSection key={service.slug} delay={(i % 3) * 0.06}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:border-champagne/50 hover:shadow-lift"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-champagne to-sage transition-transform duration-500 ease-smooth group-hover:scale-x-100"
                />
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]">
                    <SafeImage
                      src={service.image}
                      alt={service.alt}
                      variant="home"
                      fill
                      className="aspect-[16/10]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-forest shadow-soft backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl text-forest transition-colors duration-300 group-hover:text-terracotta">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sage">
                    Explore service
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          );
        })}
      </div>
    </div>
  );
}
