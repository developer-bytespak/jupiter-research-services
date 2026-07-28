import Image from "next/image";
import SectionHeader from "./SectionHeader";
import AnimatedSection from "./AnimatedSection";
import { Button } from "./Button";
import { homeNetwork, locations } from "@/data/siteData";
import { IconPin } from "./Icons";

export default function HomeNetwork() {
  return (
    <section className="section-lilac relative overflow-hidden py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <AnimatedSection className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-lg">
            <Image
              src={homeNetwork.image}
              alt={homeNetwork.alt}
              width={888}
              height={781}
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="h-auto w-full"
            />
          </div>
        </AnimatedSection>

        <div className="order-1 lg:order-2">
          <SectionHeader
            eyebrow={homeNetwork.eyebrow}
            title={homeNetwork.title}
          />
          <div className="mt-6 space-y-4">
            {homeNetwork.body.map((p) => (
              <p key={p} className="body-text">
                {p}
              </p>
            ))}
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {locations.map((loc) => (
              <li
                key={loc.region}
                className="rounded-2xl border border-line bg-white/80 px-4 py-4"
              >
                <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-label text-muted">
                  <IconPin className="h-4 w-4 text-champagne" />
                  {loc.region}
                </span>
                <p className="mt-2 text-[14px] leading-relaxed text-forest">
                  {loc.lines.join(", ")}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href={homeNetwork.cta.href} variant="secondary" size="lg" arrow>
              {homeNetwork.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
